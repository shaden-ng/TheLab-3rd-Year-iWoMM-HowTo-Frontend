import {FlatList, StyleSheet, View, Text} from "react-native";
import {CustomTheme} from "../constants/Colors";
import {useTheme} from "react-native-paper";
import {useGetTutorialsByTheme} from "../hooks/useTutorial";
import TutorialCard from "./TutorialCard";
import {extractYoutubeId} from "../utils/youtube";

export function ThemeRow({ theme }: { theme: string }) {
    const { tutorials } = useGetTutorialsByTheme(theme);
    const uiTheme = useTheme<CustomTheme>();

    return (
        <View style={{ marginBottom: 28 }}>
            <Text
                style={[
                    styles.text,
                    { color: uiTheme.colors.primaryForeground, paddingHorizontal: 16 }
                ]}
            >
                {theme}
            </Text>

            <FlatList
                data={tutorials}
                horizontal
                keyExtractor={(item) => item.id}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 16 }}
                // initialNumToRender={2}
                // windowSize={3}
                renderItem={({ item }) => {
                    const videoId = extractYoutubeId(item.videoUrl);

                    if (!videoId) return null;

                    return (
                        <View style={{ width: 300, marginRight: 14 }}>
                            <TutorialCard tutorial={item} videoId={videoId} />
                        </View>
                    );
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    text: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 8,
        paddingVertical: 10,
        marginRight: 10,
    }
})