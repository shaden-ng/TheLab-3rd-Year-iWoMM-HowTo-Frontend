import {Button, Text, useTheme} from "react-native-paper";
import { View} from "react-native";
import ThemedView from "../../../components/glass/ThemedView";
import { useState} from "react";
import ThemedSearchBar from "../../../components/ThemedSearchBar";
import GlassCard from "../../../components/glass/GlassCard";
import {router} from "expo-router";
import {CustomTheme} from "../../../constants/Colors";
import {color} from "nativewind/dist/tailwind/color";

export default function Index() {
    //unused: caused warning
    //const authContext = useContext(AuthContext);
    const theme = useTheme<CustomTheme>()
    const [search, setSearch] = useState("")
    const handleSubmit = () => {
        router.push({
            pathname: "/tutorials",
            params: { query: search},
        });
    };

    return (
        <ThemedView>
            <View style={{ flex: 1, marginVertical: 175, justifyContent: "flex-start", alignItems: "center", paddingHorizontal: 16, paddingVertical: 1 }}>
                <GlassCard>
                    <Text style={{fontSize: 19, fontWeight: "800", color: "rgba(0,0,0,0.65)", marginBottom: 35}}>Welk probleem wil je oplossen?</Text>
                    <ThemedSearchBar style={{flex: 1, marginVertical:150, marginBottom:16, justifyContent: "flex-end", alignItems: "center"}} placeholder={"Zoekopdracht..."} onChangeText={setSearch} value={search} onSubmit={handleSubmit}></ThemedSearchBar>
                    <Button style={{
                        alignSelf: "flex-end",


                    }}
                            mode={"outlined"}
                            icon="arrow-right"
                            onPress={handleSubmit}
                            labelStyle={{ color: theme.colors.background }}

                    >
                        <Text style={{ color: theme.colors.background }}>Zoek</Text>
                    </Button>
                </GlassCard>
            </View>
        </ThemedView>
    )
}
//unused: caused warning
// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         alignItems: "center",
//         justifyContent: "space-between",
//     }
// })
