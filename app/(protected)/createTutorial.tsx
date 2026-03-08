import {
    Modal,
    Icon,
    Text,
    Button,
    RadioButton,
    TextInput,
    useTheme,
    Card,
    Portal,
    ProgressBar
} from "react-native-paper";
import {CustomTheme} from "../../constants/Colors";
import ThemedView from "../../components/ThemedView";
import {useState} from "react";
import {Alert, Pressable, ScrollView, StyleSheet, View, Image} from "react-native";
import {useGetAllTutorialThemes} from "../../hooks/useTutorial";
import {Material} from "../../models/tutorial";
import * as ImagePicker from 'expo-image-picker';
import * as VideoThumbnails from 'expo-video-thumbnails';
import {uploadVideoToGCS, getSignedUrl} from "../../services/tutorialService"

export default function CreateTutorial() {
    const theme = useTheme<CustomTheme>();
    const [checked, setChecked] = useState<string>("");
    const {tutorialThemes} = useGetAllTutorialThemes();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [materials, setMaterials] = useState<Material[]>([]);
    const [video, setVideo] = useState<string | null>(null);
    const [modalVisible, setModalModalVisible] = useState(false);
    const containerStyle = {backgroundColor: theme.colors.card, padding: 20};
    const [youtubeMode, setYoutubeMode] = useState(false);
    const [youtubeUrl, setYoutubeUrl] = useState("");
    const [thumbnail, setThumbnail] = useState<string | null>(null);
    const [uploadProgress, setUploadProgress] = useState<number | null>(null);


    const addMaterial = () => {
        setMaterials([...materials, {item: "", url: "", amount: 0}]);
    };

    const handleUploadVideo = () => {
        setModalModalVisible(true);
    };

    const pickVideo = async () => {
        // Request permissions first
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permissie vereist', "Toestemming vereist om video te uploaden.");
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['videos'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        console.log(result);

        if (result.canceled || !result.assets || result.assets.length === 0) return;

        const asset = result.assets[0];
        const localVideoUri = asset.uri;

        // generate thumbnail
        try {
            const { uri } = await VideoThumbnails.getThumbnailAsync(localVideoUri, {
                time: 1000, // 1 second into the video
            });
            setThumbnail(uri);
        } catch (e) {
            console.warn("Failed to generate thumbnail", e);
        }

        // get signed URL from backend
        const localFileName = localVideoUri.split("/").pop()!;
        const signedUrlDto = await getSignedUrl(localFileName);

        // upload video directly to GCS
        await uploadVideoToGCS(localVideoUri, signedUrlDto.signedUrl, setUploadProgress);

        setVideo(signedUrlDto.publicUrl);
        console.log("Video available at:", signedUrlDto.publicUrl);
    };

    const getYoutubeThumbnail = (url: string) => {
        // Extract YouTube video ID even if there are extra query params
        const regExp = /(?:youtube\.com.*(?:\?|&)v=|youtu\.be\/)([a-zA-Z0-9_-]+)/;
        const match = url.match(regExp);

        if (match && match[1]) {
            return `https://img.youtube.com/vi/${match[1]}/0.jpg`;
        }

        return null;
    };

    return (
        <ThemedView>
            <Portal>
                <Modal
                    visible={modalVisible}
                    onDismiss={() => {
                        setModalModalVisible(false);
                        setYoutubeMode(false);
                    }}
                    contentContainerStyle={containerStyle}
                >

                    {!youtubeMode ? (
                        <>
                            <Text variant="titleMedium" style={{ marginBottom: 16 }}>
                                Kies videobron
                            </Text>

                            <Button
                                mode="contained"
                                icon="youtube"
                                style={{ marginBottom: 10 }}
                                onPress={() => setYoutubeMode(true)}
                            >
                                YouTube Video
                            </Button>

                            <Button
                                mode="outlined"
                                icon="upload"
                                onPress={() => {
                                    setModalModalVisible(false);
                                    pickVideo();
                                }}
                            >
                                Upload van apparaat
                            </Button>
                        </>
                    ) : (
                        <>
                            <Text variant="titleMedium" style={{ marginBottom: 16 }}>
                                YouTube URL:
                            </Text>

                            <TextInput
                                placeholder="https://youtube.com/..."
                                mode="outlined"
                                value={youtubeUrl}
                                onChangeText={setYoutubeUrl}
                                style={[styles.input, {borderColor: theme.colors.border}]}
                            />

                            <Button
                                mode="contained"
                                onPress={() => {
                                    const thumbnail = getYoutubeThumbnail(youtubeUrl);

                                    if (thumbnail) {
                                        setThumbnail(thumbnail);
                                        setVideo(youtubeUrl);
                                        setUploadProgress(100)
                                    }

                                    setModalModalVisible(false);
                                    setYoutubeMode(false);
                                }}
                            >
                                Bevestigen
                            </Button>

                            <Button
                                mode="text"
                                onPress={() => setYoutubeMode(false)}
                            >
                                Terug
                            </Button>
                        </>
                    )}
                </Modal>
            </Portal>
            <ScrollView style={{padding: 20}}>
                <Card style={[styles.container, {
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.backgroundMuted
                }]}>
                    <Text variant="displaySmall" style={[styles.header, {color: theme.colors.primary}]}>Tutorial
                        Maken</Text>

                    <Pressable onPress={handleUploadVideo} style={styles.uploadVideoContainer}>
                        <Icon source="camera" size={20} color={theme.colors.primary}/>
                        <Text
                            variant="bodyMedium"
                            style={{color: theme.colors.primary}}
                        >
                            Video Uploaden
                        </Text>
                    </Pressable>

                    {/* Progress indicator */}
                    {uploadProgress !== null && uploadProgress < 100 && (
                        <ProgressBar progress={uploadProgress / 100} style={{ marginVertical: 8 }} />
                    )}

                    {thumbnail && uploadProgress === 100 && (
                        <Image
                            source={{ uri: thumbnail }}
                            style={{
                                width: "100%",
                                height: 200,
                                borderRadius: 10,
                                marginTop: 10
                            }}
                            resizeMode="cover"
                        />
                    )}

                    <TextInput
                        placeholder="Titel"
                        mode="outlined"
                        value={title}
                        onChangeText={setTitle}
                        style={[styles.input, {borderColor: theme.colors.border, backgroundColor: theme.colors.card}]}
                    />

                    <TextInput
                        placeholder="Beschrijving"
                        mode={"outlined"}
                        value={description}
                        onChangeText={setDescription}
                        multiline
                        style={[styles.input, {
                            height: 100,
                            borderColor: theme.colors.border,
                            backgroundColor: theme.colors.card
                        }]}
                    />
                    {/* Theme selection */}
                    <Card style={[styles.container, {
                        borderColor: theme.colors.border,
                        backgroundColor: theme.colors.card
                    }]}>
                        <Text variant="headlineMedium"
                              style={{marginVertical: 12, color: theme.colors.primary}}>Thema</Text>
                        <RadioButton.Group onValueChange={setChecked} value={checked}>
                            <View style={styles.radioContainer}>
                                {tutorialThemes?.map((themeValue: string, index: number) => (
                                    <View key={themeValue} style={styles.radioItem}>
                                        <RadioButton value={themeValue}/>
                                        <Text>{themeValue.charAt(0).toUpperCase() + themeValue.slice(1).toLowerCase()}</Text>
                                    </View>
                                ))}
                            </View>
                        </RadioButton.Group>
                    </Card>

                    {/*adding Materials*/}
                    {materials.map((material, index) => (
                        <View key={index}
                              style={[styles.materialContainer, {
                                  borderColor: theme.colors.border,
                                  borderWidth: 2,
                                  backgroundColor: theme.colors.card
                              }]}>
                            <Text variant={"headlineMedium"}
                                  style={[styles.header, {color: theme.colors.primary}]}>Materiaal {index + 1}</Text>
                            <View style={styles.row}>
                                <TextInput
                                    placeholder="Product"
                                    mode="outlined"
                                    value={material.item}
                                    onChangeText={(text) => {
                                        const updated = [...materials];
                                        updated[index].item = text;
                                        setMaterials(updated);
                                    }}
                                    style={[styles.input, styles.productInput, {borderColor: theme.colors.border}]}
                                />

                                <TextInput
                                    placeholder="Aantal"
                                    mode="outlined"
                                    keyboardType="numeric"
                                    value={material.amount.toString()}
                                    onChangeText={(text) => {
                                        const updated = [...materials];
                                        // Remove all non-digit characters
                                        const sanitized = text.replace(/[^0-9]/g, '');
                                        updated[index].amount = sanitized === '' ? 0 : parseInt(sanitized, 10);
                                        setMaterials(updated);
                                    }}
                                    style={[styles.input, styles.amountInput, {borderColor: theme.colors.border}]}
                                />
                            </View>

                            <TextInput
                                placeholder="URL"
                                mode="outlined"
                                value={material.url}
                                onChangeText={(text) => {
                                    const updated = [...materials];
                                    updated[index].url = text;
                                    setMaterials(updated);
                                }}
                                style={[styles.input, {borderColor: theme.colors.border}]}
                            />
                        </View>
                    ))}

                    <Button mode="outlined" style={styles.materialButton} onPress={addMaterial}>Materiaal
                        Toevoegen</Button>
                </Card>
                <Button mode="contained" style={styles.submitButton}>Toevoegen</Button>
            </ScrollView>
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    header: {
        marginBottom: 20,
        textAlign: "center",
    },
    input: {
        marginVertical: 8,
        borderRadius: 5,
        borderWidth: 2,
    },
    radioContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBottom: 24,
    },
    radioItem: {
        width: "50%", // 2 items per row
        flexDirection: "row",
        alignItems: "center",
    },
    materialButton: {
        marginVertical: 20,
    },
    submitButton: {
        marginTop: 24,
        marginBottom: 100,
        paddingVertical: 8,
        borderRadius: 8,
    },
    materialContainer: {
        marginTop: 10,
        padding: 15,
        borderRadius: 8,
    },
    row: {
        flexDirection: "row",
        gap: 10,
    },
    productInput: {
        flex: 6.5,
    },
    amountInput: {
        flex: 3.5,
    },
    container: {
        borderWidth: 2,
        padding: 20,
        fontWeight: "bold"
    },
    uploadVideoContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginBottom: 5,
    }
})