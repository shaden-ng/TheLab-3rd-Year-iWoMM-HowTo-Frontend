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
                    style={[styles.input, { height: 100 }]}
                />

                {/* Theme selection */}
                <Text variant="headlineMedium" style={{marginTop: 12}}>Thema</Text>
                <RadioButton.Group onValueChange={setChecked} value={checked}>
                    <View style={styles.radioContainer}>
                        {tutorialThemes?.map((themeValue: string, index: number) => (
                            <View key={themeValue} style={styles.radioItem}>
                                <RadioButton value={themeValue} />
                                <Text>{themeValue.charAt(0).toUpperCase() + themeValue.slice(1).toLowerCase()}</Text>
                            </View>
                        ))}
                    </View>
                </RadioButton.Group>

                <Button mode="outlined" style={styles.materialButton}>Materiaal Toevoegen</Button>
                <View style={styles.hide}>
                    {/* TODO Hidden materials section (optional for future) */}
                    <TextInput placeholder="Item" mode="outlined" style={styles.input} />
                    <TextInput placeholder="URL" mode="outlined" style={styles.input} />
                    <TextInput placeholder="Amount" mode="outlined" style={styles.input} keyboardType="numeric" />
                </View>

                <Button mode="contained" style={styles.submitButton}>Toevoegen</Button>
            </ScrollView>
        </ThemedView>
    )
}

const styles =  StyleSheet.create({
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
})