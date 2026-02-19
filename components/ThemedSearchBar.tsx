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
                       borderColor: theme.colors.glassBorder,
                        marginBottom: 20,
                       // 🔹 Border
                       borderRadius: 16,

                       // 🔹 Shadow (iOS)
                       shadowColor: "#000",
                       shadowOpacity: 1,
                       shadowRadius: 8,
                       shadowOffset: { width: 0, height: 4 },

                       // 🔹 Shadow (Android)
                       elevation: 4,}}
                   inputStyle={{ color: theme.colors.textColour }}
                   placeholderTextColor= {theme.colors.textColour}
                   iconColor={theme.colors.textColour}/>

    )
}

export default ThemedSearchBar