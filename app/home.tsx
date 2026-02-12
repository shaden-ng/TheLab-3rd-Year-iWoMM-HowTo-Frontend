import {CustomTheme} from "../constants/Colors";
import {useTheme, Text} from "react-native-paper";
import {StyleSheet, View} from "react-native";
import ThemedView from "../components/ThemedView";

function Home() {
    const theme = useTheme<CustomTheme>();

    return (
        <ThemedView>
            <View style={styles.container}>
                <Text> What Problem do you want to Solve?</Text>
            </View>
        </ThemedView>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "flex-start"

    }
})
