import { Tabs } from "expo-router";
import { View, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { BlurView } from "expo-blur";
import { Icon } from "react-native-paper";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";

const { width } = Dimensions.get("window");

function CustomTabBar({ state, navigation }: BottomTabBarProps) {
    const iconMap: Record<string, string> = {
        index: "home",
        profile: "account",
        searchByTheme: "clipboard-text-search",
        settings: "cog",
    };

    return (
        <View style={styles.wrapper}>
            <BlurView intensity={120} tint="light" style={styles.pill}>
                <View style={styles.row}>
                    {state.routes.map((route, index) => {
                        const isFocused = state.index === index;

                        return (
                            <TouchableOpacity
                                key={route.key}
                                onPress={() => navigation.navigate(route.name)}
                                style={styles.tab}
                                activeOpacity={0.8}
                            >
                                <Icon
                                    source={iconMap[route.name]}
                                    size={36}
                                    color={
                                        isFocused
                                            ? "#ffffff"
                                            : "rgba(255,255,255,0.45)"
                                    }
                                />
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </BlurView>
        </View>
    );
}

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
            }}
            tabBar={(props) => <CustomTabBar {...props} />}
        >
            <Tabs.Screen name="index" />
            <Tabs.Screen name="profile" />
            <Tabs.Screen name="searchByTheme" />
            <Tabs.Screen name="settings" />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        position: "absolute",
        bottom: 85,
        width: "100%",
        alignItems: "center",
    },

    pill: {
        width: width * 0.86,
        height: 76,
        borderRadius: 100,
        overflow: "hidden",

        backgroundColor: "rgba(255,255,255,0.038)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.22)",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 16 },
        shadowOpacity: 0.25,
        shadowRadius: 30,
        elevation: 25,
    },

    row: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
    },

    tab: {
        paddingHorizontal: 6,
        justifyContent: "center",
        alignItems: "center",
    },
});