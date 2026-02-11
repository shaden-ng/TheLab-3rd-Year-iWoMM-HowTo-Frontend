import {StyleSheet} from "react-native"
import ThemedTextInput from "../components/ThemedTextInput";
import {Text, useTheme} from 'react-native-paper'
import {CustomTheme} from "../constants/Colors";
import ThemedView from "../components/ThemedView";
import ThemedButton from "../components/ThemedButton";
import {useState} from "react";

function Register() {
    const theme = useTheme<CustomTheme>();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = () => {
        console.log("Email:", email);
        console.log("Password:", password);
    }

    return (
        <ThemedView style={styles.container}>
            <Text style={[styles.title, {color: theme.colors.foreground}]}>Registreer Nieuwe Account</Text>
            <ThemedTextInput label="E-mail" value={email} onChangeText={setEmail} />
            <ThemedTextInput label="Wachtwoord" value={password} onChangeText={setPassword} />

            <ThemedButton style={{ alignSelf: "flex-end", marginEnd: 20 }} label={"submit"} mode={"outlined"} onPress={handleSubmit} />
        </ThemedView>
    )
}

export default Register

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "flex-start",
    },
    title: {
        fontWeight: "bold",
        fontSize: 18,
        marginVertical: 80
    },
})
