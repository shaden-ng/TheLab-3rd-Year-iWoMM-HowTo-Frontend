import * as React from 'react';
import { StyleSheet } from 'react-native';
import {FAB, useTheme} from 'react-native-paper';
import {CustomTheme} from "../constants/Colors"

const FloatingMicButton = () => {
    const theme = useTheme<CustomTheme>();

    return(
    <FAB
        icon="microphone"
        color={theme.colors.primaryForeground}
        style={[styles.fab, {backgroundColor: theme.colors.glassBackground, borderColor: theme.colors.glassBorder,},]}
        onPress={() => console.log('Pressed')}
    />
    );
}

const styles = StyleSheet.create({
    fab: {
        position: 'absolute',
        margin: 20,
        right: 0,
        bottom: 0,

        borderRadius: 100,
        borderWidth: 2,

        elevation: 6
    },
})

export default FloatingMicButton;