import Constants from "expo-constants";
import * as Device from "expo-device";
import { useEffect, useState } from "react";
import { FlatList, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

function InputFilter({ onChange }) {
    const [wordFiltered, setWordFiltered] = useState([]);
    const [wordLetters, setWordLetters] = useState(0);
    const [aliments, setAliments] = useState([]);
    const [value, setValue] = useState({ id: 0, name: "" });

    const API_URL =
        Platform.OS === "web"
            ? "http://localhost:3000"
            : Device.isDevice
                ? `http://${Constants.expoConfig.hostUri.split(":")[0]}:3000`
                : "http://10.0.2.2:3000"

    function filter(word) {
        setValue(word)
        if (wordFiltered.length > 0 && word.length > wordLetters) {
            setWordFiltered(prev => prev.filter(w => w.name.includes(word)));
            setWordLetters(word.length)
            return
        }

        const filtered = aliments.filter(w => w.name.includes(word));
        setWordFiltered(filtered);
        setWordLetters(word.length);
    }

    async function fetchData() {
        if (aliments.length > 0) return

        const dataFetch = await fetch(`${API_URL}/aliment`, {
            method: 'GET',
            headers: {
                "Content-Type": "application/json",
            },
            credentials: 'include',
        });

        const result = await dataFetch.json();
        console.log(result)
        if (result.success) {
            setAliments(result.data);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <>
            <View style={styles.container}>
                <TextInput value={value.name} onChangeText={value => filter(value)} style={styles.input} placeholder={'Incluir novo alimento'} placeholderTextColor="#9CA3AF" keyboardType="default" />
                <Pressable style={({ pressed }) => [styles.sendButton, pressed && styles.buttonPressed]} onPress={() => { onChange(value); setValue({ id: 0, name: "" }) }} >
                    <Text style={styles.sendButtonText}>
                        Salvar
                    </Text>
                </Pressable>
                {wordFiltered?.length > 0 && (
                    <FlatList data={wordFiltered} keyExtractor={item => item.id} showsVerticalScrollIndicator={false} renderItem={({ item }) => (
                        <Pressable onPress={() => { setValue(item); setWordFiltered([]) }}>
                            <Text style={styles.resetButtonText}> {item.name} </Text>
                        </Pressable>
                    )} />
                )}
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 14,
    },
    input: {
        height: 48,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 10,
        backgroundColor: "#FFFFFF",
        fontSize: 16,
        color: "#111827",
        outlineWidth: 0,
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

export default InputFilter