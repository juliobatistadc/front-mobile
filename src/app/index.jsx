import Constants from "expo-constants";
import * as Device from "expo-device";
import { useEffect, useState } from "react";
import { Platform, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Login from "./Login.jsx";
import Menu from "./Menu.jsx";

function index() {
    const API_URL =
        Platform.OS === "web"
            ? "http://localhost:3000"
            : Device.isDevice
                ? `http://${Constants.expoConfig.hostUri.split(":")[0]}:3000`
                : "http://10.0.2.2:3000"

    const [isLogged, setIslogged] = useState({ success: null })

    async function fetchData() {
        const dataFetch = await fetch(`${API_URL}/logged`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            credentials: 'include',
        });

        const result = await dataFetch.json();

        setIslogged(result);
    }

    useEffect(() => {
        fetchData();
    }, [])


    return (
        <>
            {isLogged.success === null ?
                (<SafeAreaProvider>
                    <SafeAreaView style={styles.safeArea}>
                        <View>
                            <Text>
                                Loading ...
                            </Text>
                        </View>
                    </SafeAreaView>
                </SafeAreaProvider>
                ) :
                isLogged.success ?
                    (<Menu />) :
                    (<Login />)}
        </>
    )
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F3F4F6",
    },
})

export default index