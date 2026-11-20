import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

function NewMeasurePage() {
    const initialValues = {
        "NewMeasurePage": "",
        "Aliment": ""
    }

    const fieldList = Object.keys(initialValues);

    const [choice, setChoice] = useState("");

    const router = useRouter();

    useEffect(() => {
        if (choice) {
            router.push(`/${choice}`);
        }
    }, [choice])

    return (
        <>
            <SafeAreaProvider>
                <SafeAreaView style={styles.safeArea}>
                    <View style={styles.header}>
                        <Text style={styles.title}>
                            Menu
                        </Text>
                    </View>
                    <FlatList style={styles.list} data={fieldList} contentContainerStyle={styles.listContent} keyExtractor={item => item} showsVerticalScrollIndicator={false} renderItem={({ item }) => (
                        <Pressable style={styles.button} onPress={() => setChoice(item)}>
                            <Text style={styles.buttonText}>{item}</Text>
                        </Pressable>
                    )} />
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
    button: {
        padding: 20,
    },
    buttonText: {
        fontSize: 20
    }
})

export default NewMeasurePage