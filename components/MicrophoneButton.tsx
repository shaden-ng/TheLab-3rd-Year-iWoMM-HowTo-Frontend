import * as React from 'react';
import { StyleSheet } from 'react-native';
import {FAB, useTheme} from 'react-native-paper';
import {CustomTheme} from "../constants/Colors"
import { useVoice } from "../utils/voiceContext";

export default function FloatingMicButton(){
    const theme = useTheme<CustomTheme>();
    const { toggle, listening } = useVoice();

    return(
    <FAB
        icon={listening ? "microphone" : "microphone-outline"}
        color={theme.colors.primaryForeground}
        style={[styles.fab, {backgroundColor: theme.colors.glassBackground, borderColor: theme.colors.glassBorder,}]}
        onPress={toggle}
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