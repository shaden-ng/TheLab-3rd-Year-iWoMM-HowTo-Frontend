import {Searchbar, useTheme} from 'react-native-paper'
import * as React from "react";
import { CustomTheme } from "../constants/Colors"
import {StyleProp, ViewStyle} from "react-native";

interface ThemedSearchBarProps {
    placeholder: string;
    onChangeText: (text: string) => void;
    value: string;
    style?: StyleProp<ViewStyle>;
}

function ThemedSearchBar({placeholder, onChangeText, value}: ThemedSearchBarProps) {
    const theme = useTheme<CustomTheme>();

    return (
        <Searchbar placeholder={placeholder} onChangeText={onChangeText} value={value}
                   style={{
                       backgroundColor: theme.colors.glassBackground,
                        borderWidth: 1,
                       borderColor: theme.colors.glassBorder}}
                   inputStyle={{ color: theme.colors.textColour }}
                   placeholderTextColor= {theme.colors.textColour}
                   iconColor={theme.colors.textColour}/>

    )
}

export default ThemedSearchBar