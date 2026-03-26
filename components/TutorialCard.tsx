import {View, StyleSheet} from "react-native";
import {CustomTheme} from "../constants/Colors";
import {Card, Chip, IconButton, useTheme, Text } from "react-native-paper";
import {youtubeThumbnailMaker} from "../utils/youtube";
import { Tutorial } from "../models/tutorial";
import { router } from "expo-router";
import {useEffect, useState } from "react";
import { generateVideoThumbnail } from "../utils/videoUtils";

interface TutorialCardProps {
    tutorial: Tutorial,
    videoId: string
}

export default function TutorialCard({tutorial, videoId}: TutorialCardProps) {
    const theme = useTheme<CustomTheme>();
    const [thumbnailUri, setThumbnailUri] = useState<string>();

    useEffect(() => {
        let isMounted = true;

        if (tutorial.isYoutubeVideo) {
            setThumbnailUri(youtubeThumbnailMaker(videoId));
        } else if (tutorial.videoUrl) {
            (async () => {
                const uri = await generateVideoThumbnail(tutorial.videoUrl, 1000);
                if (isMounted) {
                    setThumbnailUri(uri);
                }
            })();
        }

        return () => {
            isMounted = false;
        };
    }, [tutorial, videoId]);

    return (
        <Card
            style={[
                styles.card,
                {
                    backgroundColor: theme.colors.card,
                    borderColor: theme.colors.border,
                },
            ]}
            mode="elevated"
            onPress={() =>
                tutorial.videoUrl &&
                router.push({
                    pathname: "/tutorial",
                    params: {tutorialId: tutorial.id},
                })
            }
        >
            {videoId && (
                <View style={styles.thumbnailContainer}>
                    <Card.Cover
                        style={styles.thumbnail}
                        source={{
                            uri: thumbnailUri,
                        }}
                    />
                    <View style={styles.chip}>
                        <Chip icon="hammer-screwdriver" compact style={{backgroundColor: theme.colors.backgroundSecondary}}>
                            {tutorial.materials.length}
                        </Chip>
                    </View>

                    <View style={styles.overlay}>
                        <IconButton
                            icon="play-circle-outline"
                            size={60}
                            iconColor="white"
                        />
                    </View>

                    <View style={styles.titleOverlay}>
                        <Text
                            variant="titleMedium"
                            style={styles.thumbnailTitle}
                            numberOfLines={2}
                        >
                            {tutorial.title}
                        </Text>
                    </View>
                </View>
            )}
        </Card>
    )
}

const styles = StyleSheet.create({
    card: {
        width: "100%",
        marginBottom: 18,
        borderRadius: 18,
        overflow: "hidden",
        elevation: 4,
    },
    titleOverlay: {
        position: "absolute",
        borderBottomStartRadius: 20,
        right: 0,
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: "rgba(0,0,0,0.70)",
    },
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.5)", // subtle dark overlay
    },
    thumbnail: {
        height: 270,
    },
    thumbnailContainer: {
        position: "relative",
    },
    thumbnailTitle: {
        color: "white",
        fontWeight: "700",
    },
    chip: {
        position: "absolute",
        bottom: 10,
        left: 10,
        zIndex: 10,
    },
})