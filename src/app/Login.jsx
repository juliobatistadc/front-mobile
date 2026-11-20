import Constants from "expo-constants";
import * as Device from "expo-device";
import { useRouter } from 'expo-router';
import Storage from 'expo-sqlite/kv-store';
import { useEffect, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import MyInput from "./MyInput";

function Login() {
    const API_URL =
        Platform.OS === "web"
            ? "http://localhost:3000"
            : Device.isDevice
                ? `http://${Constants.expoConfig.hostUri.split(":")[0]}:3000`
                : "http://10.0.2.2:3000"

    const [value, setValue] = useState({ email: "", password: "" })
    const [isLogged, setIslogged] = useState("")
    const router = useRouter();
    // console.log(Platform.OS)
    function newValue(value, key) {
        setValue(prev => ({ ...prev, [key]: value }))
    }

    async function fetchData() {
        console.log(Platform.OS)
        console.log(`${API_URL}/login`)
        for (const key in value) {
            if (!value[key]) {
                console.log("chave: ", key, " vazia")
                return
            }
        }

        const dataFetch = await fetch(`${API_URL}/login`, {
            method: 'POST',
            body: JSON.stringify(value),
            headers: {
                "Content-Type": "application/json"
            },
            credentials: 'include',
        });

        const result = await dataFetch.json();

        await Storage.setItemAsync("ficha-de-treino", JSON.stringify(result));

        setIslogged(result);
    }

    useEffect(() => {
        if (isLogged.success) {
            router.push('/')
        }
    }, [isLogged])


    return (
        <>
            <SafeAreaProvider>
                <SafeAreaView>
                    <View style={styles.loginBox}>
                        <MyInput onChange={newValue} value={value} item={"email"} keyboardType='email-address' />
                        <MyInput onChange={newValue} value={value} item={"password"} />
                        <Pressable style={styles.button} onPress={fetchData}>
                            <Text style={styles.buttonText}>Send data</Text>
                        </Pressable>
                    </View>
                </SafeAreaView>
            </SafeAreaProvider>
        </>
    )
}

const styles = StyleSheet.create({
    loginBox: {
        marginTop: 120,
        paddingHorizontal: 20,
    },
    button: {
        width: '45%',
        height: 50,
        backgroundColor: 'black',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    buttonText: {
        color: 'white',
        fontSize: 20,
        textAlign: 'center',
        textAlignVertical: 'center',
    }
})

export default Login