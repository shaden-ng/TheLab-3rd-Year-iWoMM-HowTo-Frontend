import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, ViewStyle } from "react-native";

type Props = {
    size: number;
    color: string;
    opacity?: number;
    style?: ViewStyle;
    durationMs?: number;
    floatDistance?: number;
};

export default function Bubble({
                                   size,
                                   color,
                                   opacity = 0.6,
                                   style,
                                   durationMs = 8500,
                                   floatDistance = 50,
                               }: Props) {
    const y = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const anim = Animated.loop(
            Animated.sequence([
                Animated.timing(y, { toValue: -floatDistance, duration: durationMs, useNativeDriver: true }),
                Animated.timing(y, { toValue: 0, duration: durationMs, useNativeDriver: true }),
            ])
        );
        anim.start();
        return () => anim.stop();
    }, [y, durationMs, floatDistance]);

    return (
        <Animated.View
            style={[
                styles.bubble,
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    backgroundColor: color,
                    opacity,
                    transform: [{ translateY: y }],
                },
                style,
            ]}
        />
    );
}

const styles = StyleSheet.create({
    bubble: {
        position: "absolute",
    },
});
