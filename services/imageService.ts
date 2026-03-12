import * as ImagePicker from "expo-image-picker"
import {Alert} from "react-native";

export async function chooseProfilePicture(): Promise<string | null> {
    return new Promise((resolve) => {
        Alert.alert(
            "Profielfoto kiezen",
            "Kies een optie",
            [
                {
                    text: "Camera",
                    onPress: async () => {
                        const uri = await openCamera();
                        resolve(uri);
                    },
                },
                {
                    text: "Gallerij",
                    onPress: async () => {
                        const uri = await openGallery();
                        resolve(uri);
                    },
                },
                {
                    text: "Annuleren",
                    style: "cancel",
                    onPress: () => resolve(null),
                },
            ],
            {cancelable: true}
        );
    });
}


async function openGallery(): Promise<string | null> {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
        Alert.alert("HowTo heeft toegang nodig tot je gallerij")
        return null;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1
    });

    if (!result.canceled) {
        return result.assets[0].uri;
    }
    return null;
}

async function openCamera(): Promise<string | null> {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
        Alert.alert("HowTo heeft toegang nodig tot je camera")
        return null;
    }
    const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8
    });
    if (!result.canceled) {
        return result.assets[0].uri;
    }
    return null;
}