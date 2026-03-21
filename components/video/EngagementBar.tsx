import * as React from 'react';
import {useTutorialEngagement} from "../../hooks/useEngagement";
import {View, Text, StyleSheet} from "react-native";

interface EngagementBarProps {
    tutorialId: string;
}

export default function EngagementBar({tutorialId}: EngagementBarProps) {
    const {engagement} = useTutorialEngagement(tutorialId);

    return (
        <View style={styles.container}>
            <Text style={styles.text}>❤ {engagement.likes} Likes</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "flex-start",
        padding: 10,
        marginTop: 16,
    },
    text: {
        fontSize: 16,
        color: "#fff",
        fontWeight: "600", // Lighter weight for a sophisticated look
        marginRight: 8,
    },
});