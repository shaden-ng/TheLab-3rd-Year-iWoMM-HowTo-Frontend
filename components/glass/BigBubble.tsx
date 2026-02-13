import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, ViewStyle, StyleProp } from "react-native";

type Props = {
    size?: number;
    color?: string;
    opacity?: number;

    style?: StyleProp<ViewStyle>;

    durationMs?: number;
    floatDistance?: number;
};

export default function BigBubble({
                                      size,
                                      color,
                                      opacity,
                                      style,
                                      durationMs = 7000,
                                      floatDistance = 60,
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

    const baseFromProps: ViewStyle = {
        ...(size != null ? { width: size, height: size, borderRadius: size / 2 } : null),
        ...(color != null ? { backgroundColor: color } : null),
        ...(opacity != null ? { opacity } : null),
    };

    return (
        <Animated.View
            style={[
                styles.bubble,
                style,               // blob positioning + width + height
                baseFromProps,
                { transform: [{ translateY: y }] },
            ]}
        />
    );
}

const styles = StyleSheet.create({
    bubble: {
        position: "absolute",
    },
});
