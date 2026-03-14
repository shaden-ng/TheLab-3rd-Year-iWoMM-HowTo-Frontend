import { View, StyleSheet} from "react-native";
import {Text, Button, Portal, Modal} from "react-native-paper";
import PremiumPage from "../../app/(protected)/premiumPage"
import { useState } from "react";
import { useRouter } from "expo-router";

export default function PremiumCard() {
    const router = useRouter();

    const handleUpgrade = () => {
        router.push({
            pathname: "/premiumPage"
        })
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ga Premium</Text>

            <Text style={styles.description}>
                Bekijk onbeperkt video's.
            </Text>

            <Button
                mode="contained"
                style={styles.button}
                onPress={handleUpgrade}
            >
                Ga Premium
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        borderRadius: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: "700",
    },
    description: {
        marginTop: 8,
        opacity: 0.7,
    },
    button: {
        marginTop: 12,
    },
});