import {Button, Dialog, Divider, IconButton, Text, useTheme} from "react-native-paper";
import {CustomTheme} from "../../constants/Colors";
import {View} from "react-native";
import {useRouter} from "expo-router";
import {useQueryClient} from "@tanstack/react-query";

interface ConfirmedDialogProps {
    visible: boolean;
    message: string;
    title: string;
    buttonText: string;
    extraMessage?: string;
    path: string;
    onDismiss?: () => void;
}

export default function ConfirmedDialog({
                                            visible,
                                            message,
                                            title,
                                            buttonText,
                                            extraMessage,
                                            path,
                                            onDismiss
                                        }: ConfirmedDialogProps) {
    const theme = useTheme<CustomTheme>();
    const router = useRouter();
    const queryClient = useQueryClient();

    const handleUpgrade = () => {
        queryClient.invalidateQueries({queryKey: ["currentUser", "tutorialLike", "engagement"]});
        onDismiss?.();
        router.push({
            pathname: path
        })
    }

    return (
        <Dialog
            visible={visible}
            onDismiss={onDismiss}
            style={{
                borderWidth: 3,
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.backgroundMuted,
                borderRadius: 15
            }}>
            <View>
                <IconButton
                    iconColor={theme.colors.primary}
                    icon="close-box-outline"
                    size={25}
                    onPress={handleUpgrade}
                    style={{
                        position: "absolute",
                        right: -12,
                        top: -30,
                    }}
                />
                <Dialog.Title>
                    <Text variant={"headlineLarge"}
                          style={{textAlign: "center", color: theme.colors.foreground}}>{title}</Text>
                </Dialog.Title>
                <Divider bold style={{borderWidth: 1, borderColor: theme.colors.border}}/>
                <Dialog.Content style={{marginTop: 40, paddingHorizontal: 40}}>
                    {extraMessage && (
                        <Text variant="titleLarge"
                              style={{color: theme.colors.foregroundSecondary, marginBottom: 50, textAlign: "center"}}>
                            {extraMessage}
                        </Text>
                    )}
                    <Text variant="titleMedium"
                          style={{color: theme.colors.foregroundSecondary, textAlign: "center"}}>{message}</Text>
                </Dialog.Content>
                <Dialog.Actions style={{justifyContent: "center"}}>
                    <Button
                        mode={"contained"}
                        onPress={handleUpgrade}
                        style={{
                            backgroundColor: theme.colors.primary,
                            paddingVertical: 5,
                            paddingHorizontal: 25,
                            borderRadius: 15
                        }}>
                        <Text variant={"bodyLarge"} style={{color: theme.colors.primaryForeground}}>
                            {buttonText}
                        </Text>
                    </Button>
                </Dialog.Actions>
            </View>
        </Dialog>
    )
}