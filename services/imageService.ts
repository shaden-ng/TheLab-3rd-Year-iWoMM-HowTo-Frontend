import * as ImagePicker from "expo-image-picker"
import {Alert} from "react-native";

export async function chooseProfilePicture(): Promise<string | null> {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
        Alert.alert("HowTo heeft toegang nodig tot je gallerij");
        return null;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
    });

    if (!result.canceled) {
        return result.assets[0].uri;
    }

    return null;
}