import ThemedView from "../../components/ThemedView";
import {Card, IconButton, Text} from "react-native-paper";
import {ActivityIndicator, StyleSheet, View} from "react-native";
import {Suspense} from "react";
import {useSearchTutorial} from "../../hooks/useTutorial";
import {useLocalSearchParams, useRouter} from "expo-router";
import {FlatList} from "react-native";

export default function Tutorials() {
    return (
        <ThemedView>
            <Suspense fallback={<ActivityIndicator size="large"/>}>
                <TutorialList/>
            </Suspense>
        </ThemedView>
    )
}

function TutorialList() {
    const {title} = useLocalSearchParams<{ title: string }>();
    const {tutorials} = useSearchTutorial(title);
    const router = useRouter();

    function extractYoutubeId(url: string) {
        const regExp =
            /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/)|youtu\.be\/)([^&\n?#]+)/;
        const match = url.match(regExp);
        return match ? match[1] : url; // fallback if already ID
    }

    function youtubeThumbnailMaker(videoId: string) {
        return `https://img.youtube.com/vi/${videoId}/0.jpg`;
    }


    return (
        <ThemedView>
            <FlatList
                data={tutorials}
                keyExtractor={(item) => item.id}
                horizontal
                renderItem={({ item }) => {
                    const videoId = item.videoUrl
                        ? extractYoutubeId(item.videoUrl)
                        : null;

                    return (
                        <Card
                            style={styles.card}
                            mode="contained"
                            onPress={() =>
                                item.videoUrl &&
                                router.push({
                                    pathname: "/tutorial",
                                    params: { videoId: extractYoutubeId(item.videoUrl) },
                                })
                            }
                        >
                            <Card.Title title={item.title} />

                            {videoId && (
                                <View style={styles.thumbnailContainer}>
                                    <Card.Cover
                                        source={{
                                            uri: youtubeThumbnailMaker(videoId),
                                        }}
                                    />

                                    <View style={styles.overlay}>
                                        <IconButton
                                            icon="play-circle-outline"
                                            size={60}
                                            iconColor="white"
                                            style={styles.playButton}
                                        />
                                    </View>
                                </View>
                            )}


                            <Card.Content>
                                <Text>
                                    {item.description}
                                </Text>
                                <Text>Materials: {item.materials.length}</Text>
                                <Text>
                                    Approved: {item.isApproved ? "Yes" : "No"}
                                </Text>
                            </Card.Content>
                        </Card>
                    );
                }}
            />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    card: {
        width: 350,
        height: 240,
        marginRight: 16,
        borderRadius: 12,
        overflow: "hidden",
        elevation: 3,
    },
    thumbnailContainer: {
        position: "relative",
    },
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.25)", // subtle dark overlay
    },
    playButton: {
        backgroundColor: "rgba(0,0,0,0.6)",
    },
});