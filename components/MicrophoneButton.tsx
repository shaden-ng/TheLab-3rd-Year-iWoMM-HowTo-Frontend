import * as React from 'react';
import { StyleSheet } from 'react-native';
import {FAB, useTheme} from 'react-native-paper';
import {CustomTheme} from "../constants/Colors"
import {useVoicePlayerControls} from "../hooks/useVoicePlayerControls";

type FloatingMicButtonProps = {
    onPlay: () => void;
    onPause: () => void;
    onToggle: () => void;
    onRestart: () => void;
    onSeekBy: (seconds: number) => void;
};

export default function FloatingMicButton({onPlay, onPause, onToggle, onRestart, onSeekBy}:FloatingMicButtonProps){
    const theme = useTheme<CustomTheme>();

    const voice = useVoicePlayerControls({
        play: onPlay,
        pause: onPause,
        toggle: onToggle,
        restart: onRestart,
        seekBy: onSeekBy,
    });

    return(
    <FAB
        icon={voice.listening ? "microphone" : "microphone-outline"}
        color={theme.colors.primaryForeground}
        style={[styles.fab, {backgroundColor: theme.colors.glassBackground, borderColor: theme.colors.glassBorder,}]}
        onPress={async () => {
            await voice.toggle(); // start/stop voice listening
        }}
    />
    );
}

const styles = StyleSheet.create({
    fab: {
        position: 'absolute',
        margin: 20,
        right: 0,
        bottom: 40,
        borderRadius: 100,
        borderWidth: 2,
        elevation: 6
    },
})