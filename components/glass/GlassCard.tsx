import {View, StyleSheet, StyleProp, ViewStyle} from "react-native";
import {BlurView} from "expo-blur";
import {ReactNode} from "react";
import {useTheme} from "react-native-paper";
import {CustomTheme} from "../../constants/Colors";

type Props = {
    children: ReactNode;
    style?: StyleProp<ViewStyle>;
};

export default function GlassCard({children, style}: Props) {
    //const border = "rgba(255,255,255,0.22)";
    const fill = "rgba(255,255,255,0.12)";
    const theme = useTheme<CustomTheme>()

    return (
        <View style={[styles.wrap, style]}>
            <View pointerEvents="none" style={styles.shadow}/>
            <BlurView intensity={130} tint="light" style={[
                styles.glass,
                {
                    backgroundColor: theme.colors.layout_tabBackground,
                    borderColor: theme.colors.layout_tabBorder,
                    shadowColor: theme.colors.layout_tabShadow,
                }
            ]}>
                <View style={[styles.inner, {backgroundColor: fill}]}>
                    <View pointerEvents="none" style={StyleSheet.absoluteFillObject}>
                        <View style={styles.neutralize}/>
                        <View style={styles.bottomShade}/>
                    </View>
                    {children}
                </View>
            </BlurView>
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: {
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
    },

    shadow: {
        position: "absolute",
        width: "100%",
        height: "100%",
        borderRadius: 26,
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 18,
        shadowOffset: {width: 0, height: 10},
        elevation: 8,
    },

    glass: {
        width: "100%",
        borderRadius: 26,
        borderWidth: 1,
        overflow: "hidden",
    },

    inner: {
        width: "100%",
        borderRadius: 26,
        overflow: "hidden",
        padding: 20,
    },

    neutralize: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(255,255,255,0.06)",
    },

    bottomShade: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.12)",
    },
});
