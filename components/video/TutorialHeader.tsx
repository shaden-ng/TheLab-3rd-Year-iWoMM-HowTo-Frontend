import { useState } from "react";
import { View, LayoutAnimation, Platform, UIManager } from "react-native";
import { Card, Text, Icon } from "react-native-paper";
import { useTheme } from "react-native-paper";
import {CustomTheme} from "../../constants/Colors";

if (Platform.OS === "android") {
    UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

type TutorialHeaderProps = {
    title: string;
    theme: string;
    description: string;
    children?: React.ReactNode;
}

export default function TutorialHeader({title, theme, description, children}:TutorialHeaderProps) {
    const [expanded, setExpanded] = useState(false);
    const themeColors= useTheme<CustomTheme>();

    const toggle = () => {
        setExpanded(prev => !prev);
    };

    return (
        <View style={{ marginTop: -2 }}>
            <Card
                onPress={toggle}
                style={{
                    borderRadius: 16,
                    padding: 10,
                    backgroundColor: themeColors.colors.layout_tabBackground,
                    elevation: 6,
                }}
            >
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <Text
                        style={{
                            fontSize: 20,
                            fontWeight: "medium",
                            color: "white",
                            flex: 1
                        }}
                    >
                        {title}
                    </Text>

                    <Icon
                        source={expanded ? "chevron-up" : "chevron-down"}
                        size={26}
                        color="white"
                    />
                </View>
            </Card>

            {/* ✨ Expandable content */}
            {expanded && (
                <View
                    style={{
                        marginTop: 10, // TODO abir maybe instead of marginTop try replacing it with margin (see if that looks better to u)
                        padding: 16,
                        borderRadius: 16,
                        backgroundColor: themeColors.colors.backgroundSecondary,
                        elevation: 3
                    }}
                >
                    <Text style={{ fontWeight: "bold", marginBottom: 6 }}>
                        Thema: {theme}
                    </Text>

                    <Text style={{ marginBottom: 10 }}>
                        {description}
                    </Text>

                    {children}
                </View>
            )}
        </View>
    );
}