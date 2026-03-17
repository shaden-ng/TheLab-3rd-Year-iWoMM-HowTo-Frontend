import {StyleSheet, View} from "react-native";
import {Text, Card, Chip, useTheme, List, Button} from "react-native-paper"
import ThemedView from "../../components/glass/ThemedView";
import {CustomTheme} from "../../constants/Colors";
import {useState} from "react";
import { useSendPremiumRequest } from "../../hooks/useUser";
import ConfirmedDialog from "../../components/premium/ConfirmedDialog";

export default function PremiumPage() {
    const theme = useTheme<CustomTheme>();
    const [selectedPlan, setSelectedPlan] = useState<"monthly" | "yearly" | null>(null);
    const { mutate } = useSendPremiumRequest();
    const [confirmedDialogVisible, setConfirmedDialogVisible]= useState(false);

    const handleSelectPlan = (plan: "monthly" | "yearly") => {
        setSelectedPlan(plan);
    };

    const handlePremiumRequest = () => {
        mutate();
        setConfirmedDialogVisible(true);
    };

    return (
        <ThemedView style={styles.container}>
            <View style={{
                backgroundColor: theme.colors.backgroundMuted,
                paddingHorizontal: 20,
                borderRadius: 20,
                paddingVertical: 50
            }}>
                <Text variant={"displaySmall"} style={{color: theme.colors.primary}}>Upgrade naar Premium</Text>

                <View style={styles.cardContainer}>
                    <Card style={[
                        styles.card,
                        {
                            backgroundColor: selectedPlan === "monthly" ? theme.colors.primary : theme.colors.card,
                            borderWidth: 2,
                            borderColor: selectedPlan === "monthly" ? theme.colors.foreground : theme.colors.background
                        }
                    ]}
                          onPress={() => handleSelectPlan("monthly")}
                          elevation={5}
                    >
                        <Card.Title
                            title={"€9.99"}
                            titleVariant={"headlineMedium"}
                            subtitle={"/Maand"}
                            subtitleVariant={"titleSmall"}
                            titleStyle={{color: selectedPlan === "monthly" ? theme.colors.foreground : undefined}}
                            subtitleStyle={{color: selectedPlan === "monthly" ? theme.colors.foreground : undefined}}
                        />
                    </Card>
                    <Card style={[
                        styles.card,
                        {
                            backgroundColor: selectedPlan === "yearly" ? theme.colors.primary : theme.colors.card,
                            borderWidth: 2,
                            borderColor: selectedPlan === "yearly" ? theme.colors.foreground : theme.colors.background
                        }
                    ]}
                          onPress={() => handleSelectPlan("yearly")}
                          elevation={5}
                    >
                        <Card.Title
                            title={"€95.99"}
                            titleVariant={"headlineMedium"}
                            subtitle={"/Jaar"}
                            subtitleVariant={"titleSmall"}
                            titleStyle={{color: selectedPlan === "yearly" ? theme.colors.foreground : undefined}}
                            subtitleStyle={{color: selectedPlan === "yearly" ? theme.colors.foreground : undefined}}
                        />
                        <Chip style={[styles.chip, {backgroundColor: theme.colors.foreground}]}>
                            <Text variant={"labelSmall"} style={{fontWeight: "bold", color: theme.colors.black}}>
                                BESPAAR 20%
                            </Text>
                        </Chip>
                    </Card>
                </View>
                <>
                    <List.Item
                        style={styles.listItem}
                        title={"Oneindig videos"}
                        left={props => <List.Icon {...props} icon="check" color={theme.colors.primary}/>}
                    />
                    <List.Item
                        style={styles.listItem}
                        title={"Geen Adds"}
                        left={props => <List.Icon {...props} icon="check" color={theme.colors.primary}/>}
                    />
                    <List.Item
                        style={styles.listItem}
                        title={"Geen limiet"}
                        left={props => <List.Icon {...props} icon="check" color={theme.colors.primary}/>}
                    />

                </>
                <View style={styles.buttonContainer}>
                    <Button
                        mode="contained"
                        style={[styles.button, {backgroundColor: theme.colors.primary}]}
                        contentStyle={styles.buttonContent}
                        disabled={!selectedPlan} // Disable until a plan is selected
                        onPress={handlePremiumRequest}
                    >
                        <Text variant={"titleMedium"} style={{fontWeight: "bold", color: theme.colors.foreground}}>
                            Abonneer Nu
                        </Text>
                    </Button>
                </View>
            </View>

            <ConfirmedDialog path={"/profile"} visible={confirmedDialogVisible} title={"Welkom bij Premium! 🎉"} message={"Je abonnement is actief! Geniet van onbeperkte video's, geen advertenties en nog veel meer. Veel plezier!"} buttonText={"Aan de slag!"}/>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        padding: 20
    },
    cardContainer: {
        marginTop: 20,
        flexDirection: "row",
        gap: 20
    },
    card: {
        marginTop: 8,
        width: "45%",
        padding: 7,
        paddingBottom: 15,
        marginBottom: 50
    },
    chip: {
        marginTop: 20,
        borderRadius: 20,
        marginHorizontal: 10,
    },
    listItem: {
        marginVertical: -8,
    },
    buttonContainer: {
        marginTop: 50,
        gap: 5,
    },
    button: {
        borderRadius: 16,
        marginVertical: 5,
    },
    buttonContent: {
        height: 60,
    },
});