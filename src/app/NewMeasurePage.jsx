import { useState } from "react";
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import MyInput from "./MyInput";

function NewMeasurePage() {
    const API_URL =
        Platform.OS === "web"
            ? "http://localhost:3000"
            : Platform.OS === "android"
                ? "http://192.168.180.191:3000"
                : "http://10.0.2.2:3000";

    const initialValues = {
        "leftArm": "",
        "rightArm": "",
        "leftForearm": "",
        "rightForearm": "",
        "chest": "",
        "abdomen": "",
        "hip": "",
        "leftThigh": "",
        "rightThigh": "",
        "leftCalf": "",
        "rightCalf": ""
    }

    const fieldList = Object.keys(initialValues)

    const [value, setValue] = useState(initialValues)
    const [measureCreated, setMeasureCreated] = useState({})

    function numericOnly(value, item) {
        const numbersRule = /\d/
        const onlyNumbers = numbersRule.test(value)
        let newValue = value

        if (!onlyNumbers) {
            newValue = value.slice(0, value.length - 2)
        }

        setValue((prev) => ({ ...prev, [item]: newValue }))
    }

    async function fetchData() {
        for (const key in value) {
            if (!value[key]) {
                console.log("chave: ", key, " vazia")
                return
            }
        }
        const dataFetch = await fetch(`${API_URL}/measure/user/1`, {
            method: 'POST',
            body: JSON.stringify(value),
            headers: {
                "Content-Type": "application/json",
            },
            credentials: 'include',
        });

        const result = await dataFetch.json();

        setMeasureCreated(result);
    }

    console.log(measureCreated)

    return (
        <>
            <SafeAreaProvider>
                <SafeAreaView style={styles.safeArea}>
                    <View style={styles.header}>
                        <Text style={styles.title}>
                            Nova avaliação
                        </Text>
                        <Text style={styles.subtitle}>
                            Preencha suas medidas corporais
                        </Text>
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
                                Salvar medidas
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
    listContent: {
        paddingHorizontal: 20,
        paddingTop: 15,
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

export default NewMeasurePage