import {View, Text, StyleSheet} from "react-native"

const Register = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Register New Account</Text>
        </View>
    )
}

export default Register

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        fontWeight: "bold",
        fontSize: 18,
    }
})
