import * as React from 'react';
import {useTutorialEngagement} from "../../hooks/useEngagement";
import {View, Text} from "react-native";

interface EngagementBarProps {
    tutorialId: string;
}

export default function EngagementBar({tutorialId}: EngagementBarProps){
    const {engagement} = useTutorialEngagement(tutorialId);

    return (
        <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
            <Text>❤ likes {engagement.likes}</Text>
            {/*<Text>👁  views {engagement.views}</Text>*/}
        </View>
    );
}
