import {StyleSheet} from "react-native"
import ThemedTextInput from "../components/ThemedTextInput";
import {Button, Text, useTheme} from 'react-native-paper'
import {CustomTheme} from "../constants/Colors";
import ThemedView from "../components/ThemedView";
import {useState} from "react";
import {Link} from "expo-router";
import {router} from "expo-router";

function Register() {
    const theme = useTheme<CustomTheme>();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = () => {
        console.log("Email:", email);
        console.log("Password:", password);

        router.replace("/home")
    }

    return (
        <ThemedView style={styles.container}>
            <Text style={[styles.title, {color: theme.colors.foreground}]}>Registreer Nieuw Account</Text>
            <ThemedTextInput label="E-mail" value={email} onChangeText={setEmail}/>
            <ThemedTextInput label="Wachtwoord" value={password} onChangeText={setPassword}/>

            <Button style={{
                alignSelf: "flex-end",
                marginEnd: 20
            }}
                    mode={"outlined"}
                    icon={"arrow-right"}
                    onPress={handleSubmit}
            >
                Submit
            </Button>
            <Link href={""}
                  style={[
                      styles.link,
                      {
                          color: theme.colors.foregroundSecondary,
                          borderColor: theme.colors.foregroundSecondary
                      }]
                  }
            >
                Heb je al een account? Log In
            </Link>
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
    link: {
        marginVertical: 20,
        borderBottomWidth: 1,
    }
})
