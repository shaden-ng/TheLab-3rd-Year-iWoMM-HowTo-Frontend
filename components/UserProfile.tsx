import {View, Text, Image, StyleSheet, Pressable} from "react-native";
import {User} from "../models/user";
import {chooseProfilePicture} from "../services/imageService"

type Props = {
    user: User;
};

const UserProfile = ({ user}: Props) => {

    const handleChangePhoto = async () => {
            await chooseProfilePicture();
    };

    return (
        <View style={styles.card}>
            <Pressable onPress={handleChangePhoto}>
            <Image
                source={{ uri: user.profilePicture }}
                style={styles.image}
            />
            </Pressable>

            <Text style={styles.name}>
                {user.firstName} {user.lastName}
            </Text>

            <Text style={styles.username}>
                @{user.username}
            </Text>

            <Text style={styles.email}>
                {user.email}
            </Text>

            {user.isPremium && (
                <Text style={styles.premium}>
                    ⭐ Premium Member
                </Text>
            )}
        </View>
    );
};
const styles = StyleSheet.create({
    card: {
        borderWidth: 1,
        borderColor: "#ddd",
        padding: 20,
        borderRadius: 10,
        width: 250,
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 3, // Android shadow
        backgroundColor: "white",
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 12,
    },
    name: {
        fontSize: 18,
        fontWeight: "600",
    },
    username: {
        marginTop: 4,
        opacity: 0.7,
    },
    email: {
        marginTop: 6,
        opacity: 0.6,
    },
    premium: {
        marginTop: 12,
        color: "gold",
        fontWeight: "600",
    },
});
export default UserProfile;