import {Button, Text, useTheme} from "react-native-paper";
import { View} from "react-native";
import ThemedView from "../../../components/glass/ThemedView";
import { useState} from "react";
import ThemedSearchBar from "../../../components/ThemedSearchBar";
import GlassCard from "../../../components/glass/GlassCard";
import {router} from "expo-router";
import { CustomTheme } from "../../../constants/Colors";

export default function Index() {
    const [search, setSearch] = useState("")
    const theme = useTheme<CustomTheme>();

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
                    <Text variant={"headlineMedium"} style={{fontWeight: "800", color: "rgba(0,0,0,0.65)", marginBottom: 24}}>Welk probleem wil je oplossen?</Text>
                    <ThemedSearchBar style={{flex: 1, marginVertical:150, marginBottom:16, justifyContent: "flex-end", alignItems: "center"}} placeholder={"Zoekopdracht..."} onChangeText={setSearch} value={search} onSubmit={handleSubmit}></ThemedSearchBar>
                    <Button style={{
                        alignSelf: "flex-end",
                    }}
                            mode={"outlined"}
                            icon={"arrow-right"}
                            onPress={handleSubmit}
                            buttonColor={theme.colors.primary}
                            textColor={theme.colors.foreground}
                    >
                        Zoek
                    </Button>
                </GlassCard>
            </View>
        </ThemedView>
    )
}
