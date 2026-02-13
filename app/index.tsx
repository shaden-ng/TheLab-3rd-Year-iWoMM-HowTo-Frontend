import {StyleSheet, View} from "react-native";
import {Link} from "expo-router";
import ThemedView from "../components/ThemedView";
import {Text, useTheme, Icon} from "react-native-paper"
import type {CustomTheme} from "../constants/Colors";

function Index() {
    const theme = useTheme<CustomTheme>();

    return (
        <ThemedView style={styles.container}>
            <View style={{position: "relative", marginTop: 100}}>
                <Text style={[styles.subtitle, {top: -10, color: theme.colors.primaryForeground}]}>Join the</Text>
                <Text style={[styles.title, {color: theme.colors.foregroundSecondary}]}>HowTo</Text>
                <Text style={[styles.subtitle, {
                    bottom: -10,
                    right: 1,
                    color: theme.colors.primaryForeground
                }]}>Community</Text>
            </View>

            <Link href={"/register"}
            >
                <Text style={{
                    marginTop: 15,
                    color: theme.colors.foreground,
                    fontSize: 25
                }}
                > Registreren <Icon size={20} source={"arrow-right"} color={theme.colors.foreground}
                                    allowFontScaling={true}/> </Text>
            </Link>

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


export default Index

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