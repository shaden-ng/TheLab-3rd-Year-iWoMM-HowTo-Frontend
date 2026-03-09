import {Button, Dialog, Divider, IconButton, Text, useTheme} from "react-native-paper";
import {CustomTheme} from "../../constants/Colors";

interface PremiumDialogProps {
    visible: boolean;
    setVisible: (visible: boolean) => void;
    extraMessage?: string;
}

export default function PremiumDialog({visible, setVisible, extraMessage}: PremiumDialogProps) {
    const theme = useTheme<CustomTheme>();

    return (
        <Dialog visible={visible} style={{
            borderWidth: 3,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.card,
            borderRadius: 0
        }}>
            <IconButton
                iconColor={theme.colors.primary}
                icon="close-box-outline"
                size={25}
                onPress={() => setVisible(false)}
                style={{
                    position: "absolute",
                    right: -12,
                    top: -30,
                }}
            />
            <Dialog.Title>
                <Text variant={"headlineLarge"}
                      style={{textAlign: "center", color: theme.colors.foregroundSecondary}}>HowTo Premium</Text>
            </Dialog.Title>
            <Divider bold style={{borderWidth: 1, borderColor: theme.colors.border}}/>
            <Dialog.Content style={{marginTop: 40, paddingHorizontal: 40}}>
                {extraMessage && (
                    <Text variant="titleMedium" style={{ color: theme.colors.black, marginBottom: 50 }}>
                        {extraMessage}
                    </Text>
                )}
                <Text variant="titleMedium" style={{color: theme.colors.black}}>Upgrade naar Premium om oneindig
                    videos te bekijken</Text>
            </Dialog.Content>
            <Dialog.Actions style={{justifyContent: "center"}}>
                <Button mode={"contained"} onPress={() => setVisible(false)}
                        style={{backgroundColor: theme.colors.primary, padding: 5}}>
                    <Text variant={"bodyLarge"} style={{color: theme.colors.primaryForeground}}>
                        Upgrade naar Premium
                    </Text>
                </Button>
            </Dialog.Actions>
        </Dialog>
    )
}