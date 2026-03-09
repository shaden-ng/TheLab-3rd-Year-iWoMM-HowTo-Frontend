import * as ImagePicker from "expo-image-picker"
import {Alert} from "react-native";

export async function chooseProfilePicture(): Promise<string | null> {
    const cameraPermission = await ImagePicker.requestCameraPermissionsAsync()
    const libraryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync()

    if (!cameraPermission.granted && !libraryPermission.granted) {
        Alert.alert("Geef HowTo toegang tot Gallerij en Camera")
        return null;
    }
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
                }
            },

            {
                text: "Gallerij",
                onPress: async () => {
                    const uri = await openGallery();
                    resolve(uri);
                }
            },
            {
                text: "Annuleren",
                style: "cancel",
                onPress: () => resolve(null)
            }
        ]
    );
    });
}

 async function openGallery():Promise<string | null>{
     const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
         if (!permission.granted) {
             Alert.alert("HowTo heeft toegang nodig tot je gallerij")
             return null;
         }

         const result = await ImagePicker.launchImageLibraryAsync({
             allowsEditing: true,
             aspect: [1, 1],
             quality: 0.8
             });
         if (!result.canceled) {
         return result.assets[0].uri;
         }
         return null;
 }

async function openCamera(): Promise<string | null>{
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted){
        Alert.alert("HowTo heeft toegang nodig tot je camera")
        return null;
    }
    const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8
    });
    if (!result.canceled) {
        return result.assets[0].uri;
    }
    return null;
}