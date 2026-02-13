import React from "react";
import { View, StyleSheet, StyleProp, ViewStyle } from "react-native";
import { BlurView } from "expo-blur";

type Props = {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
};

export default function GlassCard({ children, style }: Props) {
    return (
        <BlurView intensity={100} tint="light" style={[styles.card, style]}>
            <View pointerEvents="none" style={StyleSheet.absoluteFillObject}>
                <View style={styles.neutralize} />
                <View style={styles.bottomShade} />
            </View>
            {children}
        </BlurView>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 26,
        overflow: "hidden",
        padding: 50,
        backgroundColor: "rgba(255,255,255,0.20)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.60)",
        shadowOpacity: 10,
        shadowRadius: 100,
        shadowOffset: { width: 0, height: 16 },
        elevation: 10,
    },
    highlight: {
        position: "absolute",
        top: 10,
        borderRadius: 999,
        backgroundColor: "rgba(255,255,255,0.30)",
    },
    neutralize: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(255,255,255,0.1)", // <- strong neutralizer
    },
    bottomShade: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 1000,
        backgroundColor: "rgba(0,0,0,0.16)",
    },
});
