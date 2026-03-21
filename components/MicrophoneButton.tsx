import * as React from 'react';
import {StyleSheet, TouchableOpacity, TouchableWithoutFeedback, View} from 'react-native';
import {FAB, useTheme, Text} from 'react-native-paper';
import {CustomTheme} from "../constants/Colors"
import {useVoicePlayerControls} from "../hooks/useVoicePlayerControls";
import { Icon } from 'react-native-paper';


type FloatingMicButtonProps = {
    onPlay: () => void;
    onPause: () => void;
    onToggle: () => void;
    onRestart: () => void;
    onSeekBy: (seconds: number) => void;
};

export default function FloatingMicButton({onPlay, onPause, onToggle, onRestart, onSeekBy}:FloatingMicButtonProps){
    const theme = useTheme<CustomTheme>();
    const [menuVisible, setMenuVisible] = React.useState(false);
    const voice = useVoicePlayerControls({
        play: onPlay,
        pause: onPause,
        toggle: onToggle,
        restart: onRestart,
        seekBy: onSeekBy,
    });

    return (
        <>
            {menuVisible && (
                <TouchableWithoutFeedback onPress={() => setMenuVisible(false)}>
                    <View style={StyleSheet.absoluteFill} />
                </TouchableWithoutFeedback>
            )}

            <View style={styles.container}>
                {menuVisible && (
                    <View style={[styles.popup, { backgroundColor: "#1E293B" + "F2" }]}>

                        <Text style={styles.menuTitle}>
                            Gebruik de microfoon voor
                        </Text>

                        <View style={styles.divider} />

                        <TouchableOpacity style={styles.menuItem}>
                            <Icon source="play-circle-outline" size={18} color="#CBD5F5" />
                            <Text style={styles.menuText}>Tutorial besturen</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.menuItem}>
                            <Icon source="compass-outline" size={18} color="#CBD5F5" />
                            <Text style={styles.menuText}>Navigeren in de app</Text>
                        </TouchableOpacity>

                    </View>
                )}

                <FAB
                    icon={voice.listening ? "microphone" : "microphone-outline"}
                    color={theme.colors.primaryForeground}
                    style={[
                        styles.fab,
                        {
                            backgroundColor: theme.colors.glassBackground,
                            borderColor: theme.colors.glassBorder,
                            transform: [{ translateY: 6 }],
                        },
                    ]}
                    onPress={async () => {
                        await voice.toggle();
                    }}
                    onLongPress={() => setMenuVisible(true)}
                />
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    fab: {
        position: 'absolute',
        margin: 5,
        right: 0,
        bottom: -18,
        borderRadius: 100,
        borderWidth: 2,
        elevation: 6
    },
    popup: {
        position: "relative",
        bottom: 40,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 12,
        elevation: 10,
        gap: 6,
        alignItems: "center",
    },
    container: {
        position: 'absolute',
        right: 20,
        bottom: 40,
        alignItems: "center",
    },
    menuTitle: {
        fontSize: 13,
        fontWeight: "600",
        color: "#94A3B8", // softer than white
        textAlign: "center",
    },

    divider: {
        height: 1,
        width: "100%",
        backgroundColor: "rgba(255,255,255,0.1)",
        marginVertical: 6,
    },

    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingVertical: 8,
    },

    menuText: {
        fontSize: 15,
        fontWeight: "500",
        color: "#E2E8F0",
    },
});