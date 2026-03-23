import * as React from 'react';
import {useTutorialEngagement} from "../../hooks/useEngagement";
import {View, StyleSheet} from "react-native";
import { Icon, Text } from "react-native-paper";

interface EngagementBarProps {
    tutorialId: string;
}

export default function EngagementBar({tutorialId}: EngagementBarProps) {
    const {engagement} = useTutorialEngagement(tutorialId);

    return (
        <View style={styles.container}>
            <Text variant={"headlineSmall"}><Icon source={"heart-outline"} size={25}/> {engagement.likes}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "flex-end",
        marginTop: 8
    },
});