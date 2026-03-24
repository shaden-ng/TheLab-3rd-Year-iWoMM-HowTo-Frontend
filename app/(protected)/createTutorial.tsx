import {
    Icon,
    Text,
    Button,
    RadioButton,
    TextInput,
    useTheme,
    Card,
    ProgressBar
} from "react-native-paper";
import {CustomTheme} from "../../constants/Colors";
import ThemedView from "../../components/glass/ThemedView";
import {useState} from "react";
import {Pressable, ScrollView, StyleSheet, View, Image} from "react-native";
import {useGetAllTutorialThemes, useAddTutorial} from "../../hooks/useTutorial";
import {Material} from "../../models/tutorial";
import VideoUploadModal from "../../components/VideoUploadModal";
import {useRouter} from "expo-router";

export default function CreateTutorial() {
    const theme = useTheme<CustomTheme>();
    const [checked, setChecked] = useState<string>("");
    const {tutorialThemes} = useGetAllTutorialThemes();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [materials, setMaterials] = useState<Material[]>([]);
    const [video, setVideo] = useState<string | null>(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [thumbnail, setThumbnail] = useState<string | null>(null);
    const [uploadProgress, setUploadProgress] = useState<number | null>(null);
    const {submitTutorial} = useAddTutorial();
    const router = useRouter();

    const addMaterial = () => {
        setMaterials([...materials, {item: "", url: "", amount: 0}]);
    };

    const handleUploadVideo = () => {
        setModalVisible(true);
    };

    const handleSubmit = () => {
        if (!title || !checked || !video) return; // todo add verplichte velden indicatie
        submitTutorial({title, description, videoUrl: video, theme: checked, materials});
        router.push({pathname: "/profile"})
    };


    return (
        <ThemedView>
            <VideoUploadModal
                visible={modalVisible}
                onDismiss={() => setModalVisible(false)}
                setVideo={setVideo}
                setThumbnail={setThumbnail}
                setUploadProgress={setUploadProgress}
            />
            <ScrollView style={{padding: 20}}>
                <Card style={[styles.container, {
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.backgroundMuted
                }]}>
                    <Text variant="displaySmall" style={[styles.header, {color: theme.colors.primary}]}>Tutorial
                        Maken</Text>

                    <Pressable onPress={handleUploadVideo} style={styles.uploadVideoContainer}>
                        <Icon source="camera" size={20} color={theme.colors.primary}/>
                        <Text
                            variant="bodyMedium"
                            style={{color: theme.colors.primary}}
                        >
                            Video Uploaden
                        </Text>
                    </Pressable>

                    {/* Progress indicator when uploading a video*/}
                    {uploadProgress !== null && uploadProgress < 100 && (
                        <ProgressBar progress={uploadProgress / 100} style={{marginVertical: 8}}/>
                    )}

                    {thumbnail && uploadProgress === 100 && (
                        <Image
                            source={{uri: thumbnail}}
                            style={{
                                width: "100%",
                                height: 200,
                                borderRadius: 10,
                                marginTop: 10
                            }}
                            resizeMode="cover"
                        />
                    )}

                    <TextInput
                        placeholder="Titel"
                        placeholderTextColor={theme.colors.black}
                        mode="outlined"
                        value={title}
                        onChangeText={setTitle}
                        textColor={theme.colors.black}
                        style={[styles.input, {borderColor: theme.colors.border, backgroundColor: theme.colors.card}]}
                    />

                    <TextInput
                        placeholder="Beschrijving"
                        placeholderTextColor={theme.colors.black}
                        mode={"outlined"}
                        value={description}
                        textColor={theme.colors.black}
                        onChangeText={setDescription}
                        multiline
                        style={[styles.input, {
                            height: 100,
                            borderColor: theme.colors.border,
                            backgroundColor: theme.colors.card
                        }]}
                    />

                    {/* Theme selection */}
                    <Card style={[styles.container, {
                        borderColor: theme.colors.border,
                        backgroundColor: theme.colors.card
                    }]}>
                        <Text variant="headlineMedium"
                              style={{marginVertical: 12, color: theme.colors.border}}>Thema</Text>
                        <RadioButton.Group onValueChange={setChecked} value={checked}>
                            <View style={styles.radioContainer}>
                                {tutorialThemes?.map((themeValue: string) => (
                                    <View key={themeValue} style={styles.radioItem}>
                                        <RadioButton value={themeValue} uncheckedColor={theme.colors.border}/>
                                        <Text
                                            style={{color: theme.colors.black}}>{themeValue.charAt(0).toUpperCase() + themeValue.slice(1).toLowerCase()}</Text>
                                    </View>
                                ))}
                            </View>
                        </RadioButton.Group>
                    </Card>

                    {/* adding materials*/}
                    {materials.map((material, index) => (
                        <View key={index}
                              style={[styles.materialContainer, {
                                  borderColor: theme.colors.border,
                                  borderWidth: 2,
                                  backgroundColor: theme.colors.card
                              }]}>
                            <Text variant={"headlineMedium"}
                                  style={[styles.header, {color: theme.colors.border}]}>Materiaal {index + 1}</Text>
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
                                    style={[styles.input, styles.productInput, {borderColor: theme.colors.border}]}
                                />

                                <TextInput
                                    placeholder="Aantal"
                                    mode="outlined"
                                    keyboardType="numeric"
                                    value={material.amount === 0 ? "" : material.amount.toString()}
                                    onChangeText={(text) => {
                                        const updated = [...materials];
                                        // Remove all non-digit characters
                                        const sanitized = text.replace(/[^0-9]/g, '');
                                        updated[index].amount = sanitized === '' ? 0 : parseInt(sanitized, 10);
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

                    <Button mode="outlined" style={styles.materialButton} onPress={addMaterial}>Materiaal
                        Toevoegen</Button>
                </Card>
                <Button mode="contained" onPress={handleSubmit} style={styles.submitButton}>Toevoegen</Button>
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
    materialButton: {
        marginVertical: 20,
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
    },
    uploadVideoContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginBottom: 5,
    }
})