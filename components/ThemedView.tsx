import {View, ViewStyle, ViewProps, StyleProp} from "react-native";
import {CustomTheme} from "../constants/Colors"
import {useTheme} from "react-native-paper";

interface ThemedViewProps extends ViewProps {
    style?: StyleProp<ViewStyle>;
}

function ThemedView({style, ...props}: ThemedViewProps)  {
    const theme = useTheme<CustomTheme>();

    return (
        <View style={[{backgroundColor: theme.colors.background}, style]}{...props}/>
    )
}

export default ThemedView