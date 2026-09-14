import { StyleSheet, Text, TextInput, View } from "react-native"

function MyInput({ value, item, onChange, keyboardType = "default" }) {
    return (
        <>
            <View style={styles.container}>
                <Text style={styles.label}>
                    {item}:
                </Text>
                <TextInput value={value[item]} onChangeText={value => onChange(value, item)} style={styles.input} placeholder={`Digite ${item}`} placeholderTextColor="#9CA3AF" keyboardType={keyboardType} />
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 14,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 6,
        textTransform: "capitalize",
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
})

export default MyInput