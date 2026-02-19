import ThemedView from "../../components/ThemedView";
import {Button, Card, Text} from "react-native-paper";
import {ActivityIndicator, StyleSheet} from "react-native";
import {Suspense, useContext} from "react";
import {useSearchTutorial} from "../../hooks/useTutorial";
import {useLocalSearchParams} from "expo-router";

export default function Tutorials() {
    return (
        <ThemedView style={styles.container}>
            <Suspense fallback={<ActivityIndicator size="large"/>}>
                <TutorialList />
            </Suspense>
        </ThemedView>
    )
}

function TutorialList() {
    const {title} = useLocalSearchParams<{ title: string }>();
    const {tutorials} = useSearchTutorial(title);

    return (
        <ThemedView style={styles.list}>
            {tutorials.map((t) => (
                <Card key={t.id} style={styles.card} mode="outlined">
                    <Card.Title title={t.title} subtitle={t.theme} />
                    <Card.Content>
                        <Text style={styles.description}>{t.description}</Text>
                        <Text>Materials: {t.materials.length}</Text>
                        <Text>Approved: {t.isApproved ? "Yes" : "No"}</Text>
                    </Card.Content>
                    {t.videoUrl && (
                        <Card.Actions>
                            <Button onPress={() => console.log("Play video", t.videoUrl)}>
                                Watch Video
                            </Button>
                        </Card.Actions>
                    )}
                </Card>
            ))}
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    loading: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    list: {
        flex: 1,
        gap: 12,
    },
    card: {
        marginBottom: 12,
        borderRadius: 12,
        elevation: 3,
    },
    description: {
        marginBottom: 8,
    },
});