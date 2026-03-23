import { Modal, Button, Text, TextInput, useTheme, Portal } from 'react-native-paper';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as VideoThumbnails from 'expo-video-thumbnails';
import {CustomTheme} from "../constants/Colors";
import {useState} from "react";
import {getSignedUrl, uploadVideoToGCS} from "../services/googleStorageService";

interface VideoUploadModalProps {
    visible: boolean;
    onDismiss: () => void;
    setVideo: (uri: string) => void;
    setThumbnail: (uri: string) => void;
    setUploadProgress: (progress: number | null) => void;
}

export default function VideoUploadModal({ visible, onDismiss, setVideo, setThumbnail, setUploadProgress }: VideoUploadModalProps) {
    const theme = useTheme<CustomTheme>();
    const [youtubeMode, setYoutubeMode] = useState(false);
    const [youtubeUrl, setYoutubeUrl] = useState("");

    const pickVideo = async () => {
        // Request permissions first (cannot do in the beginning of the app)
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert("HowTo heeft toegang nodig tot je gallerij");
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['videos'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (result.canceled || !result.assets || result.assets.length === 0) return;

        const asset = result.assets[0];
        const localVideoUri = asset.uri;

        // generate thumbnail TODO UPLOAD TO BUCKET so we can use in tutorials and profile page
        try {
            const { uri } = await VideoThumbnails.getThumbnailAsync(localVideoUri, {
                time: 100000, // 100 second into the video
            });
            setThumbnail(uri);
        } catch (e) {
            console.warn("Failed to generate thumbnail", e);
        }

        // get signed URL from backend
        const localFileName = localVideoUri.split("/").pop()!;
        const signedUrlDto = await getSignedUrl(localFileName);

        onDismiss()

        // upload video directly to GCS
        await uploadVideoToGCS(localVideoUri, signedUrlDto.signedUrl, setUploadProgress);

        setVideo(signedUrlDto.publicUrl);
        console.log("Video available at:", signedUrlDto.publicUrl);
    };

    const getYoutubeThumbnail = (url: string) => {
        const regExp = /(?:youtube\.com.*[?&]v=|youtu\.be\/)([a-zA-Z0-9_-]+)/;
        const match = url.match(regExp);
        return match ? `https://img.youtube.com/vi/${match[1]}/0.jpg` : null;
    };

    return (
        <Portal>
            <Modal
                visible={visible}
                onDismiss={() => {
                    setYoutubeMode(false);
                    onDismiss();
                }}
                contentContainerStyle={{ backgroundColor: theme.colors.card, paddingVertical: 48, paddingHorizontal: 24, marginHorizontal: 24, borderRadius: 8}}
            >
                {!youtubeMode ? (
                    <>
                        <Text variant="titleLarge" style={{ marginBottom: 24, color: theme.colors.secondaryForeground, textAlign: "center" }}>Selecteer videobron</Text>
                        <Button mode="contained" icon="youtube" style={{ marginBottom: 10 }} onPress={() => setYoutubeMode(true)}>YouTube Video</Button>
                        <Button mode="outlined" icon="upload" textColor={theme.colors.secondaryForeground} onPress={pickVideo}>Upload via apparaat</Button>
                    </>
                ) : (
                    <>
                        <Text variant="titleLarge" style={{ marginBottom: 24, color: theme.colors.secondaryForeground }}>YouTube URL:</Text>
                        <TextInput placeholder="https://youtube.com/..." mode="outlined" value={youtubeUrl} onChangeText={setYoutubeUrl} style={{ marginBottom: 16 }}/>
                        <Button mode="contained" onPress={() => {
                            const thumbnail = getYoutubeThumbnail(youtubeUrl);
                            if (thumbnail) {
                                setThumbnail(thumbnail);
                                setVideo(youtubeUrl);
                                setUploadProgress(100);
                            }
                            onDismiss();
                            setYoutubeMode(false);
                        }}>Bevestigen</Button>
                        <Button mode="text" textColor={theme.colors.secondaryForeground} onPress={() => setYoutubeMode(false)}>Terug</Button>
                    </>
                )}
            </Modal>
        </Portal>
    );
}