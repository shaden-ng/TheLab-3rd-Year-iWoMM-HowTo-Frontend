import {Text, Button, RadioButton, TextInput, useTheme} from "react-native-paper";
import {CustomTheme} from "../../constants/Colors";
import ThemedView from "../../components/ThemedView";
import {useState} from "react";
import {ScrollView, StyleSheet, View} from "react-native";
import {useGetAllTutorialThemes} from "../../hooks/useTutorial";

export default function CreateTutorial() {
    const theme = useTheme<CustomTheme>();
    const [checked, setChecked] = useState<string>("");
    const {tutorialThemes} = useGetAllTutorialThemes();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [materials, setMaterials] = useState([
        {item: "", url: "", amount: ""}
    ]);

    const addMaterial = () => {
        setMaterials([...materials, {item: "", url: "", amount: ""}]);
    };
    return (
        <ThemedView>
            <ScrollView contentContainerStyle={styles.container}>
                <Text variant="displaySmall" style={styles.header}>Tutorial Maken</Text>

                <TextInput
                    placeholder="Titel"
                    mode="outlined"
                    value={title}
                    onChangeText={setTitle}
                    style={styles.input}
                />

                <TextInput
                    placeholder="Beschrijving"
                    mode="outlined"
                    value={description}
                    onChangeText={setDescription}
                    multiline
                    style={[styles.input, {height: 100}]}
                />

                {/* Theme selection */}
                <Text variant="headlineMedium" style={{marginTop: 12}}>Thema</Text>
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

                {materials.map((material, index) => (
                    <View key={index} style={styles.materialContainer}>
                        <Text variant={"headlineMedium"}>Materiaal {index + 1}</Text>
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
                                style={[styles.input, styles.productInput]}
                            />

                            <TextInput
                                placeholder="Aantal"
                                mode="outlined"
                                keyboardType="numeric"
                                value={material.amount}
                                onChangeText={(text) => {
                                    const updated = [...materials];
                                    updated[index].amount = text;
                                    setMaterials(updated);
                                }}
                                style={[styles.input, styles.amountInput]}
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
                            style={styles.input}
                        />
                    </View>
                ))}

                <Button mode="outlined" style={styles.materialButton} onPress={addMaterial}>Materiaal Toevoegen</Button>

                <Button mode="contained" style={styles.submitButton}>Toevoegen</Button>
            </ScrollView>
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    header: {
        marginBottom: 20,
        textAlign: "center",
    },
    input: {
        marginVertical: 8,
        borderRadius: 8,
    },
    radioContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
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
        paddingVertical: 8,
        borderRadius: 8,
    },
    materialContainer: {
        marginTop: 10,
        padding: 10,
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
})