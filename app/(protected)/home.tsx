import {CustomTheme} from "../../constants/Colors";
import {useTheme, Text, Button} from "react-native-paper";
import {StyleSheet, View} from "react-native";
import ThemedView from "../../components/ThemedView";
import {useState} from "react";
import ThemedSearchBar from "../../components/ThemedSearchBar";
import GlassCard from "../../components/glass/GlassCard";
import {router} from "expo-router";

function Home() {
    const theme = useTheme<CustomTheme>();
    const [search, setSearch] = useState("")
    const handleSubmit = () => {
        router.push({
            pathname: "/tutorial",
            params: { videoId: "wUi4E4IACfQ"},
        });
    };
    return (
        <ThemedView>
            <View style={{ flex: 1, marginVertical: 175, justifyContent: "flex-start", alignItems: "center", paddingHorizontal: 16, paddingVertical: 1 }}>
                <GlassCard>
                    <Text style={{fontSize:  20, fontWeight: "800", color: "rgba(0,0,0,0.65)", marginBottom: 35}}> What Problem do you want to Solve?</Text>
                    <ThemedSearchBar style= {{flex: 1, marginVertical:150, justifyContent: "flex-end", alignItems: "center"}} placeholder={"Search problem..."} onChangeText={setSearch} value={search}></ThemedSearchBar>
                    <Button style={{
                        alignSelf: "flex-end",
                        marginEnd: 20
                    }}
                            mode={"outlined"}
                            icon={"arrow-right"}
                            onPress={handleSubmit}
                    >
                        Search
                    </Button>
                </GlassCard>
            </View>
        </ThemedView>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent:"flex-start"
    },

    text: {
        fontWeight: "bold",
        fontSize: 18,
        marginVertical: 80
    }
})
