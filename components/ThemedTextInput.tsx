import {TextInput, useTheme} from "react-native-paper";
import {useState} from "react";
import {CustomTheme} from "../constants/Colors";

interface ThemedTextInputProps {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
}

function ThemedTextInput({ label, value, onChangeText }: ThemedTextInputProps) {
    const theme = useTheme<CustomTheme>();

    return (
        <TextInput style={{width: "90%", marginBottom: 20}} textColor={theme.colors.foreground} mode="outlined" label={label} value={value} onChangeText={onChangeText}/>
    )
}

export default ThemedTextInput
