import Constants from "expo-constants";
import * as Device from "expo-device";
import { useState } from "react";
import { FlatList, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import InputFilter from "./InputFilter";

function ConsumedAliments() {
    const [fieldList, setFieldList] = useState([]);

    const API_URL =
        Platform.OS === "web"
            ? "http://localhost:3000"
            : Device.isDevice
                ? `http://${Constants.expoConfig.hostUri.split(":")[0]}:3000`
                : "http://10.0.2.2:3000"

    function newItem(item) {
        setFieldList(prev => [...prev, item])
    }

    function includePortion(id, portion) {
        const newFieldList = fieldList.map(item => item.id !== id ? item : { ...item, portion: portion })
        setFieldList(newFieldList);
    }

    async function createConsumedAliments() {
        if (fieldList.length < 1) return
        
        const dataFetch = await fetch(`${API_URL}/aliment-consumed`, {
            method: 'POST',
            body: JSON.stringify(fieldList),
            headers: {
                "Content-Type": "application/json",
            },
            credentials: 'include',
        });

        const result = await dataFetch.json();
        setFieldList([])
        console.log(result.success)
    }

    function removeItem(id) {
        const newFieldList = fieldList.filter(item => item.id !== id);
        setFieldList(newFieldList);
    }

    return (
        <>
            <SafeAreaProvider>
                <SafeAreaView style={styles.safeArea}>
                    <View style={styles.header}>
                        <Text style={styles.title}>
                            Alimentos consumidos
                        </Text>
                        <Text style={styles.subtitle}>
                            Inclua os alimentos
                        </Text>
                    </View>
                    <View style={styles.input}>
                        <InputFilter onChange={newItem} />
                    </View>

                    {fieldList &&
                        (
                            <FlatList style={styles.list} data={fieldList} contentContainerStyle={styles.listContent} keyExtractor={item => item.id} showsVerticalScrollIndicator={false} renderItem={({ item }) => (
                                <View key={item.name}>
                                    <Text>{item.name}</Text>
                                    <TextInput style={styles.input} placeholder={'Porção em gr'} onChangeText={value => includePortion(item.id, Number(value))} placeholderTextColor="#9CA3AF" keyboardType="numeric" />
                                    <Pressable style={({ pressed }) => [styles.resetButton, pressed && styles.buttonPressed]} onPress={() => removeItem(item.id)}>
                                        <Text style={styles.resetButtonText}> Remover </Text>
                                    </Pressable>
                                </View>
                            )} />
                        )}

                    <View style={styles.buttonsBox}>
                        <Pressable style={({ pressed }) => [styles.resetButton, pressed && styles.buttonPressed]} onPress={() => setFieldList([])}>
                            <Text style={styles.resetButtonText}> Limpar </Text>
                        </Pressable>
                        <Pressable style={({ pressed }) => [styles.sendButton, pressed && styles.buttonPressed]} onPress={createConsumedAliments}>
                            <Text style={styles.sendButtonText}>
                                Salvar
                            </Text>
                        </Pressable>
                    </View>
                </SafeAreaView>
            </SafeAreaProvider>
        </>
    )
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F3F4F6",
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        color: "#111827",
    },
    subtitle: {
        marginTop: 5,
        fontSize: 15,
        color: "#6B7280",
    },
    list: {
        flex: 1,
    },
    input: {
        paddingHorizontal: 20,
        paddingTop: 15
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    buttonsBox: {
        flexDirection: "row",
        gap: 12,
        padding: 20,
        backgroundColor: "#FFFFFF",
        borderTopWidth: 1,
        borderTopColor: "#E5E7EB",
    },
    resetButton: {
        flex: 1,
        height: 50,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#D1D5DB",
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
    },
    sendButton: {
        flex: 1.5,
        height: 50,
        borderRadius: 10,
        backgroundColor: "#111827",
        justifyContent: "center",
        alignItems: "center",
    },
    resetButtonText: {
        color: "#374151",
        fontSize: 16,
        fontWeight: "600",
    },
    sendButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "600",
    },
    buttonPressed: {
        opacity: 0.7,
    },
})

export default ConsumedAliments