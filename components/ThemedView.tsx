import {View, ViewStyle, ViewProps, StyleProp} from "react-native";
import MeshBackground from "./glass/MeshBackGround";

interface ThemedViewProps extends ViewProps {
    style?: StyleProp<ViewStyle>;
}

function ThemedView({style, ...props}: ThemedViewProps)  {

    return (
        <MeshBackground>
        <View style={[{
            flex: 1,
            backgroundColor: "transparent",
        }, style]}{...props}/>
        </MeshBackground>
    )
}

export default ThemedView