import {IconButton, useTheme} from "react-native-paper";
import type {CustomTheme} from "../../constants/Colors";
import {StyleProp, ViewStyle, View, StyleSheet} from "react-native";
import {BlurView} from "expo-blur";
import {useToggleLike, useIsTutorialLiked} from "../../hooks/useEngagement";


interface ThemedVideoMenuProps {
    isPlaying: boolean;
    style?: StyleProp<ViewStyle>;
    onTogglePlay: () => void;
    onSeekBy: (seconds: number) => void;
    onRestart: () => void;
    tutorialId: string;
}

export default function ThemedVideoMenu({
                                            isPlaying,
                                            style,
                                            onTogglePlay,
                                            onSeekBy,
                                            onRestart,
                                            tutorialId
                                        }: ThemedVideoMenuProps) {
    const theme = useTheme<CustomTheme>();
    const {liked} = useIsTutorialLiked(tutorialId)
    const {toggleLike} = useToggleLike()

    // glass look (works nicely on teal backgrounds)
    const border = "rgba(255,255,255,0.22)";
    const glassFill = "rgba(255,255,255,0.12)";
    const icon = "rgba(255,255,255,0.92)";
    const iconMuted = "rgba(255,255,255,0.78)";

    // keep your theme color if you want; this makes it pretty on your background
    const mainIcon = theme.colors.primaryForeground ?? icon;

    return (
        <View style={[styles.wrap, style]}>
            {/* shadow (so it feels like a floating card) */}
            <View style={styles.shadow}/>

            {/* glass card */}
            <BlurView intensity={35} tint="light" style={[styles.glass, {borderColor: border}]}>
                <View style={[styles.bar, {backgroundColor: glassFill}]}>
                    <IconButton
                        icon="replay"
                        iconColor={iconMuted || mainIcon}
                        size={34}
                        onPress={onRestart}
                        style={styles.btn}
                    />

                    <IconButton
                        icon="rewind-10"
                        iconColor={mainIcon}
                        size={44}
                        onPress={() => onSeekBy(-10)}
                        style={styles.btn}
                    />

                    {/* Center pill for play/pause (prettier) */}
                    <View style={[styles.centerPill, {borderColor: border}]}>
                        <BlurView intensity={40} tint="light" style={styles.centerBlur}>
                            <IconButton
                                icon={isPlaying ? "pause-circle" : "play-circle"}
                                iconColor={mainIcon}
                                size={62}
                                onPress={onTogglePlay}
                                style={styles.centerBtn}
                            />
                        </BlurView>
                    </View>

                    <IconButton
                        icon="fast-forward-10"
                        iconColor={mainIcon}
                        size={44}
                        onPress={() => onSeekBy(+10)}
                        style={styles.btn}
                    />

                    <IconButton
                        icon={liked ? "heart" : "heart-outline"}
                        iconColor={mainIcon}
                        size={34}
                        onPress={() => toggleLike(tutorialId)}
                        style={styles.btn}
                    />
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
        paddingHorizontal: 16,
    },

    // subtle floating shadow (iOS + Android)
    shadow: {
        position: "absolute",
        width: "92%",
        height: 78,
        borderRadius: 999,
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 18,
        shadowOffset: {width: 0, height: 10},
        elevation: 8,
    },

    glass: {
        width: "92%",
        borderRadius: 999,
        borderWidth: 1,
        overflow: "hidden",
    },

    bar: {
        height: 78,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 10,
    },

    btn: {
        margin: 0,
    },

    centerPill: {
        width: 66,
        height: 66,
        borderRadius: 999,
        borderWidth: 1,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
    },

    centerBlur: {
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
    },

    centerBtn: {
        margin: 0,
    },
});