import {View, Text, ActivityIndicator, FlatList} from "react-native";
import {ThemeRow} from "../../../components/ThemeRow"
import ThemedView from "../../../components/glass/ThemedView";
import {Suspense} from "react";
import {useGetAllTutorialThemes} from "../../../hooks/useTutorial";


export default function SearchByTheme() {
    return (
        <ThemedView>
           <Suspense fallback={<ActivityIndicator size="large"/>}>
               <ThemesList />
           </Suspense>
        </ThemedView>
    )
}

function ThemesList() {
    const { tutorialThemes } = useGetAllTutorialThemes();

    return (
        <FlatList
            data={tutorialThemes}
            keyExtractor={(item) => item}
            contentContainerStyle={{ paddingTop: 70, paddingBottom: 40 }}
            renderItem={({ item }) => (
                <Suspense fallback={<ActivityIndicator />}>
                    <ThemeRow theme={item} />
                </Suspense>
            )}
        />
    );
}