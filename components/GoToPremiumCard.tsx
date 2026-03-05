import { View, StyleSheet } from "react-native";
import {Text, Button, useTheme} from "react-native-paper";
import {CustomTheme} from "../constants/Colors";

const theme = useTheme<CustomTheme>();
type Props = {
    onUpgrade: () => void;
};

export default function PremiumCard({ onUpgrade }: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Go Premium</Text>

            <Text style={styles.description}>
                Unlock unlimited playbacks.
            </Text>

            <Button
                mode="contained"
                style={styles.button}
                onPress={onUpgrade}
            >
                Upgrade to Premium
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        borderRadius: 16,
        backgroundColor: theme.colors.primaryForeground,
    },
    title: {
        fontSize: 18,
        fontWeight: "700",
    },
    description: {
        marginTop: 8,
        opacity: 0.7,
    },
    button: {
        marginTop: 12,
    },
});