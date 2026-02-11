import * as React from 'react';
import { Button } from 'react-native-paper';
import {StyleProp, ViewStyle} from "react-native";

interface ThemedButtonProps {
    label: string;
    onPress: () => void;
    mode: 'text' | 'outlined' | 'contained' | 'elevated' | 'contained-tonal'
    style?: StyleProp<ViewStyle>;
}

const ThemedButton = ({label, onPress, mode, style}: ThemedButtonProps) => (
    <Button icon="arrow-right-circle-outline" mode={mode} onPress={onPress} style={style}>
        {label}
    </Button>
);

export default ThemedButton;