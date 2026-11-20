import { useState } from "react";
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import MyInput from "./MyInput";

function AlimentPage() {
    const API_URL =
        Platform.OS === "web"
            ? "http://localhost:3000"
            : Platform.OS === "android"
                ? "http://10.0.0.101:3000"  //192.168.180.191
                : "http://10.0.2.2:3000";

    const initialValues = {
        "portion": "",
        "protein": "",
        "carb": "",
        "fat": "",
    }

    const fieldList = Object.keys(initialValues)

    const [value, setValue] = useState({...initialValues, name: ""})
    const [alimentIncluded, setAlimentIncluded] = useState({})

    function numericOnly(value, item) {
        const numbersRule = /\d/
        const onlyNumbers = numbersRule.test(value)
        let newValue = value

        if (!onlyNumbers) {
            newValue = value.slice(0, value.length - 2)
        }

        setValue((prev) => ({ ...prev, [item]: newValue }))
    }
    
    function text(value, item){
        setValue((prev) => ({ ...prev, [item]: value }))
    }

    async function fetchData() {
        for (const key in value) {
            if (!value[key]) {
                console.log("chave: ", key, " vazia")
                return
            }
        }

        const dataFetch = await fetch(`${API_URL}/aliment`, {
            method: 'POST',
            body: JSON.stringify(value),
            headers: {
                "Content-Type": "application/json",
            },
            credentials: 'include',
        });

        const result = await dataFetch.json();

        setAlimentIncluded(result);
    }

    console.log(API_URL)

    return (
        <>
            <SafeAreaProvider>
                <SafeAreaView style={styles.safeArea}>
                    <View style={styles.header}>
                        <Text style={styles.title}>
                            Novo alimento
                        </Text>
                        <Text style={styles.subtitle}>
                            Inclua os macro nutrientes do alimento
                        </Text>
                    </View>
                    <View style={styles.input}>
                        <MyInput onChange={text} value={value} item="name" />
                    </View>
                    <FlatList style={styles.list} data={fieldList} contentContainerStyle={styles.listContent} keyExtractor={item => item} showsVerticalScrollIndicator={false} renderItem={({ item }) => (
                        <MyInput onChange={numericOnly} value={value} item={item} keyboardType='numeric' />
                    )} />
                    <View style={styles.buttonsBox}>
                        <Pressable style={({ pressed }) => [styles.resetButton, pressed && styles.buttonPressed]} onPress={() => setValue(initialValues)}>
                            <Text style={styles.resetButtonText}> Limpar </Text>
                        </Pressable>
                        <Pressable style={({ pressed }) => [styles.sendButton, pressed && styles.buttonPressed]} onPress={fetchData} >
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

export default AlimentPage