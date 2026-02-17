import React from "react";
import { View, ViewStyle, ViewProps, StyleProp } from "react-native";
import MeshBackground from "./glass/MeshBackGround";

interface ThemedViewProps extends ViewProps {
    style?: StyleProp<ViewStyle>;
    children?: React.ReactNode;
}

export default function ThemedView({ style, children, ...props }: ThemedViewProps) {
    return (
        <MeshBackground>
            <View
                {...props}
                style={[{ flex: 1, backgroundColor: "transparent" }, style]}
            >
                {children}
            </View>
        </MeshBackground>
    );
}
