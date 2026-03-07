import {Text, Button, RadioButton, TextInput, useTheme, Card} from "react-native-paper";
import {CustomTheme} from "../../constants/Colors";
import ThemedView from "../../components/ThemedView";
import {useState} from "react";
import {ScrollView, StyleSheet, View} from "react-native";
import {useGetAllTutorialThemes} from "../../hooks/useTutorial";
import {Material} from "../../models/tutorial";

export default function CreateTutorial() {
    const theme = useTheme<CustomTheme>();
    const [checked, setChecked] = useState<string>("");
    const {tutorialThemes} = useGetAllTutorialThemes();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [materials, setMaterials] = useState<Material[]>([]);

    const addMaterial = () => {
        setMaterials([...materials, { item: "", url: "", amount: 0 }]);
    };


    return (
        <ThemedView>
            <ScrollView style={{padding: 20}}>
                <Card style={[styles.container, {
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.backgroundMuted
                }]}>
                    <Text variant="displaySmall" style={[styles.header,{color: theme.colors.primary}]}>Tutorial Maken</Text>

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
                        style={[styles.input, {height: 100, borderColor: theme.colors.border, backgroundColor: theme.colors.card}]}
                    />
                    {/* Theme selection */}
                    <Card style={[styles.container, {
                        borderColor: theme.colors.border,
                        backgroundColor: theme.colors.card
                    }]}>
                        <Text variant="headlineMedium" style={{marginVertical: 12, color: theme.colors.primary}}>Thema</Text>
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

                    {materials.map((material, index) => (
                        <View key={index}
                              style={[styles.materialContainer, {
                                  borderColor: theme.colors.border,
                                  borderWidth: 2,
                                  backgroundColor: theme.colors.card
                              }]}>
                            <Text variant={"headlineMedium"} style={[styles.header, {color: theme.colors.primary}]}>Materiaal {index + 1}</Text>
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
                                    style={[styles.input, styles.productInput,{borderColor: theme.colors.border}]}
                                />

                                <TextInput
                                    placeholder="Aantal"
                                    mode="outlined"
                                    keyboardType="numeric"
                                    value={material.amount.toString()}
                                    onChangeText={(text) => {
                                        const updated = [...materials];
                                        updated[index].amount = Number(text);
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

                <Button mode="outlined" style={styles.materialButton} onPress={addMaterial}>Materiaal Toevoegen</Button>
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
    hide: {
        display: "none",
    },
    materialButton: {
        marginVertical: 8,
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
    }
})