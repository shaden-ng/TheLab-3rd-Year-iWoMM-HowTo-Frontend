import {CustomTheme} from "../constants/Colors";
import {useTheme, Text} from "react-native-paper";
import {StyleSheet, View} from "react-native";
import ThemedView from "../components/ThemedView";
import {useState} from "react";
import ThemedSearchBar from "../components/ThemedSearchBar";
import MeshBackground from "../components/glass/MeshBackGround";
import GlassCard from "../components/glass/GlassCard";
function Home() {
    const theme = useTheme<CustomTheme>();
    const [search, setSearch] = useState("")
    return (
        <MeshBackground>
            <View style={{ flex: 1, marginVertical: 175, justifyContent: "flex-start", alignItems: "center", paddingHorizontal: 16, paddingVertical: 1 }}>
                <GlassCard>
                    <Text style={{fontSize: 20, fontWeight: "800", color: "rgba(0,0,0,0.65)", marginBottom: 35}}> What Problem do you want to Solve?</Text>
                    <ThemedSearchBar style= {{flex: 1, marginVertical:150, justifyContent: "flex-end", alignItems: "center"}} placeholder={"Search problem..."} onChangeText={setSearch} value={search}></ThemedSearchBar>
                </GlassCard>
            </View>
        </MeshBackground>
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
