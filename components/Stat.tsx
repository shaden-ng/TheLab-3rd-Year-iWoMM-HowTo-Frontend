import { View, StyleSheet } from "react-native";
import { Icon, Text } from "react-native-paper";

interface StatProps {
    label: string,
    value: string,
    isInfinity?: boolean
}

export default function Stat({label, value, isInfinity}: StatProps) {
    return (
        <View style={styles.stat}>
            {isInfinity ? (
                <Icon
                    source="infinity"
                    size={28}
                    // color={theme.colors.foregroundSecondary}
                />
            ) : (
                <Text style={styles.statValue}>{value}</Text>
            )}
            <Text style={styles.statLabel}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    statsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    stat: {
        alignItems: "center",
        flex: 1,
    },
    statValue: {
        fontSize: 18,
        fontWeight: "700",
    },
    statLabel: {
        opacity: 0.6,
        marginTop: 4,
    },
});