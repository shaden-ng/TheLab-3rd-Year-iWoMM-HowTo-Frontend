import {StyleSheet, Text, useColorScheme, View} from "react-native";
import {Link} from "expo-router";
import { Colors } from "../constants/Colors"

const Home = () => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? "light"];

    return (
        <View style={[styles.container, {backgroundColor: theme.background}]}>
            <View style={{position: "relative", marginTop: 100}}>
                <Text style={[styles.subtitle, {top: -10, color: theme.foreground}]}>Join the</Text>
                <Text style={[styles.title, {color: theme.foregroundSecondary}]}>HowTo</Text>
                <Text style={[styles.subtitle, {bottom: -10, right: 1, color: theme.foreground}]}>Community</Text>
            </View>

            <Link href={"/register"} style={{
                marginTop: 15,
                color: theme.foreground,
                fontSize: 25
            }}>Registreren</Link>

            <Link href={""} style={[styles.link, {color: theme.foregroundSecondary}]}>Heb je al een account? Log In</Link>
        </View>
    )
}


export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "space-around"
    },
    title: {
        fontWeight: "bold",
        fontSize: 70,
    },
    subtitle: {
        position: "absolute",
        fontSize: 20
    },
    link: {
        marginVertical: 10,
        borderBottomWidth: 1,
    }
})