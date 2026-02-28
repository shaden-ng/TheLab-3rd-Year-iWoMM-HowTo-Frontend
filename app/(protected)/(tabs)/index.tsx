import {Button, Text} from "react-native-paper";
import {StyleSheet, View} from "react-native";
import ThemedView from "../../../components/ThemedView";
import {useContext, useState} from "react";
import ThemedSearchBar from "../../../components/ThemedSearchBar";
import GlassCard from "../../../components/glass/GlassCard";
import {AuthContext} from "../../../utils/authContext";
import {router} from "expo-router";

export default function Index() {
    //unused: caused warning
    //const authContext = useContext(AuthContext);
    const [search, setSearch] = useState("")
    const handleSubmit = () => {
        router.push({
            pathname: "/tutorials",
            params: { title: search},
        });
    };

    return (
        <ThemedView>
            <View style={{ flex: 1, marginVertical: 175, justifyContent: "flex-start", alignItems: "center", paddingHorizontal: 16, paddingVertical: 1 }}>
                <GlassCard>
                    <Text style={{fontSize: 19, fontWeight: "800", color: "rgba(0,0,0,0.65)", marginBottom: 35}}>Welk probleem wil je oplossen?</Text>
                    <ThemedSearchBar style={{flex: 1, marginVertical:150, marginBottom:16, justifyContent: "flex-end", alignItems: "center"}} placeholder={"Zoekopdracht..."} onChangeText={setSearch} value={search} onSubmit={handleSubmit}></ThemedSearchBar>
                    <Button style={{
                        alignSelf: "center",


                    }}
                            mode={"outlined"}
                            icon={"arrow-right"}
                            onPress={handleSubmit}
                    >
                        Zoek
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
