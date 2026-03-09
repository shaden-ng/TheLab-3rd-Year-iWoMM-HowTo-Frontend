import * as React from 'react';
import { DataTable } from 'react-native-paper';
import {useTutorialEngagement} from "../../hooks/useEngagement";

interface EngagementBarProps {
    tutorialId: string;
}

const EngagementBar = ({ tutorialId }: EngagementBarProps) => {
    const {engagement} = useTutorialEngagement(tutorialId);

        return (
            <DataTable>
                <DataTable.Header>
                    <DataTable.Title>Engagement</DataTable.Title>
                    <DataTable.Title numeric>Likes</DataTable.Title>
                    <DataTable.Title numeric>Views</DataTable.Title>

                    <DataTable.Row>
                        <DataTable.Cell>Total</DataTable.Cell>
                        <DataTable.Cell numeric>{engagement.likes}</DataTable.Cell>
                        <DataTable.Cell numeric>{engagement.views}</DataTable.Cell>
                    </DataTable.Row>
                </DataTable.Header>
            </DataTable>
        )
    };
    export default EngagementBar