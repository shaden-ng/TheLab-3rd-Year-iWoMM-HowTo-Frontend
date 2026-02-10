import {StyleSheet, Text, View} from "react-native";
import {Link} from "expo-router";

const Home = () => {
    return (
        <View style={styles.container}>
            <View style={{position: "relative"}}>
                <Text style={[styles.subtitle, {top: -10}]}>Join The</Text>
                <Text style={styles.title}>HowTo</Text>
                <Text style={[styles.subtitle, {bottom: -10, right: 1}]}>Community</Text>
            </View>

            <Link href={"/register"} style={{
                marginTop: 15,
            }}>Register Now</Link>

            <Link href={""} style={styles.link}>already have an account?</Link>
        </View>
    )
}


export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "space-around",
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