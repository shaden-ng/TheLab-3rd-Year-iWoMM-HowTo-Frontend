import {Searchbar, useTheme} from 'react-native-paper'
import { CustomTheme } from "../constants/Colors"
import {StyleProp, ViewStyle} from "react-native";

interface ThemedSearchBarProps {
    placeholder: string;
    onChangeText: (text: string) => void;
    value: string;
    style?: StyleProp<ViewStyle>;
    onSubmit: () => void;
}

function ThemedSearchBar({placeholder, onChangeText, onSubmit, value}: ThemedSearchBarProps) {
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
                       shadowOpacity: 0.1,
                       shadowRadius: 8,
                       shadowOffset: { width: 0, height: 4 },

                       // 🔹 Shadow (Android)
                       elevation: 4,}}
                   inputStyle={{ color: theme.colors.primaryForeground }}
                   placeholderTextColor= {theme.colors.primaryForeground}
                   iconColor={theme.colors.primaryForeground}
                   onSubmitEditing={onSubmit}

        />

    )
}

export default ThemedSearchBar