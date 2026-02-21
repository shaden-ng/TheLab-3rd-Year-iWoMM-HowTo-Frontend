import { View, ViewStyle, ViewProps, StyleProp } from "react-native";
import MeshBackground from "./glass/MeshBackGround";
import {ReactNode} from "react";

interface ThemedViewProps extends ViewProps {
    style?: StyleProp<ViewStyle>;
    children?: ReactNode;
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
