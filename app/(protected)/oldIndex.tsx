// import {Alert, StyleSheet, View} from "react-native";
// import {Text, Button} from "react-native-paper"
// import {AuthContext} from "../../utils/authContext";
// import {useContext} from "react";
// import {keycloakService} from "../../services/keycloak";
//
// export default function Index() {
//     const authContext = useContext(AuthContext);
//
//     const handleLogout = async () => {
//         try {
//             console.log("🚪 Logging out user...");
//
//             // Get refresh token (if available) to revoke it
//             const storedTokens = await keycloakService.getStoredTokens();
//             const refreshToken = storedTokens?.refreshToken;
//
//             // Call KeycloakService logout
//             await keycloakService.logout(storedTokens?.refreshToken, storedTokens?.idToken);
//             authContext.logOut();
//         } catch (error) {
//             console.error("Logout failed:", error);
//             Alert.alert("Error", "Logout failed. Please try again.");
//         }
//     };
//
//     return (
//         <View style={styles.container}>
//             <Text style={styles.subtitle}>Index</Text>
//             <Button mode={"outlined"} onPress={handleLogout}>
//                 LogOut
//             </Button>
//         </View>
//     )
// }
// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         alignItems: "center",
//         justifyContent: "space-evenly"
//     },
//     title: {
//         fontWeight: "bold",
//         fontSize: 70,
//     },
//     subtitle: {
//         fontSize: 20
//     },
//     link: {
//         marginVertical: 10,
//         borderBottomWidth: 1,
//     }
// })