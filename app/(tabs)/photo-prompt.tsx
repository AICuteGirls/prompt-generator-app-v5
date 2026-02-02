import { ScrollView, Text, View, TextInput, TouchableOpacity, Pressable, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

interface PhotoPromptData {
  initialIdea: string;
  genre: string;
  mood: string;
  cameraSettings: string;
  lighting: string;
  composition: string;
  place: string;
  person: string;
  appearance: string;
  action: string;
  storytelling: string;
}

export default function PhotoPromptScreen() {
  const router = useRouter();
  const colors = useColors();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<PhotoPromptData>({
    initialIdea: "",
    genre: "",
    mood: "",
    cameraSettings: "",
    lighting: "",
    composition: "",
    place: "",
    person: "",
    appearance: "",
    action: "",
    storytelling: "",
  });

  const handleGenerate = async () => {
    if (!data.initialIdea.trim()) {
      alert("Пожалуйста, введите вашу идею");
      return;
    }

    setLoading(true);
    try {
      // Simulate API call to generate structured prompt
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const generatedPrompt = buildPhotoPrompt(data);

      // Navigate to result screen with generated prompt
      router.push({
        pathname: "/prompt-result",
        params: { prompt: generatedPrompt, type: "photo" },
      });
    } catch (error) {
      alert("Ошибка при генерации промпта");
    } finally {
      setLoading(false);
    }
  };

  const buildPhotoPrompt = (formData: PhotoPromptData): string => {
    const sections = [
      `Picture Quality: ${formData.cameraSettings || "Professional camera setup with optimal settings for high-quality image generation"}`,
      `Light Setup: ${formData.lighting || "Professional lighting arrangement"}`,
      `Camera Angle & Framing: ${formData.composition || "Well-composed framing"}`,
      `Place: ${formData.place || "Professional setting"}`,
      `Person: ${formData.person || ""}`,
      `Appearance, Clothing, and Accessories: ${formData.appearance || "Stylish appearance"}`,
      `Action: ${formData.action || "Natural pose and expression"}`,
      `Storytelling Tip: ${formData.storytelling || "Captures the essence of the moment"}`,
    ].filter((section) => !section.includes(": ") || section.split(": ")[1].trim());

    return sections.join("\n\n");
  };

  const FormField = ({
    label,
    placeholder,
    value,
    onChangeText,
    multiline = false,
  }: {
    label: string;
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    multiline?: boolean;
  }) => (
    <View className="gap-2">
      <Text className="text-sm font-semibold text-foreground">{label}</Text>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
        className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
        style={{ color: colors.foreground }}
      />
    </View>
  );

  return (
    <ScreenContainer className="p-0">
      <View className="flex-row items-center justify-between px-6 py-4 bg-surface border-b border-border">
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
        >
          <Text className="text-lg text-primary font-semibold">‹ Назад</Text>
        </Pressable>
        <Text className="text-lg font-bold text-foreground">Фото-промпт</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1 px-6 py-6 gap-6">
        {/* Initial Idea */}
        <FormField
          label="Ваша идея *"
          placeholder="Опишите вашу идею для фотографии..."
          value={data.initialIdea}
          onChangeText={(text) => setData({ ...data, initialIdea: text })}
          multiline
        />

        {/* Genre & Subject */}
        <FormField
          label="Жанр и сюжет"
          placeholder="Например: портрет, пейзаж, fashion, предметная съёмка..."
          value={data.genre}
          onChangeText={(text) => setData({ ...data, genre: text })}
        />

        {/* Mood & Style */}
        <FormField
          label="Настроение и стиль"
          placeholder="Например: драматичный, минималистичный, яркий, мрачный..."
          value={data.mood}
          onChangeText={(text) => setData({ ...data, mood: text })}
        />

        {/* Camera Settings */}
        <FormField
          label="Настройки камеры"
          placeholder="Камера, объектив, диафрагма, выдержка, ISO..."
          value={data.cameraSettings}
          onChangeText={(text) => setData({ ...data, cameraSettings: text })}
          multiline
        />

        {/* Lighting */}
        <FormField
          label="Освещение"
          placeholder="Описание источников света, их интенсивность и направление..."
          value={data.lighting}
          onChangeText={(text) => setData({ ...data, lighting: text })}
          multiline
        />

        {/* Composition */}
        <FormField
          label="Композиция и ракурс"
          placeholder="Ракурс, линии композиции, глубина резкости..."
          value={data.composition}
          onChangeText={(text) => setData({ ...data, composition: text })}
          multiline
        />

        {/* Place */}
        <FormField
          label="Место действия"
          placeholder="Где происходит действие? Студия, природа, город..."
          value={data.place}
          onChangeText={(text) => setData({ ...data, place: text })}
        />

        {/* Person */}
        <FormField
          label="Персонаж (опционально)"
          placeholder="Описание модели или персонажа..."
          value={data.person}
          onChangeText={(text) => setData({ ...data, person: text })}
        />

        {/* Appearance */}
        <FormField
          label="Одежда и аксессуары"
          placeholder="Описание одежды, макияжа, аксессуаров..."
          value={data.appearance}
          onChangeText={(text) => setData({ ...data, appearance: text })}
          multiline
        />

        {/* Action */}
        <FormField
          label="Действие и поза"
          placeholder="Что делает персонаж? Какая поза? Какие эмоции?"
          value={data.action}
          onChangeText={(text) => setData({ ...data, action: text })}
          multiline
        />

        {/* Storytelling */}
        <FormField
          label="Смысл кадра (Storytelling)"
          placeholder="Какую историю рассказывает этот кадр? Какие смыслы в нём заложены?"
          value={data.storytelling}
          onChangeText={(text) => setData({ ...data, storytelling: text })}
          multiline
        />

        {/* Generate Button */}
        <Pressable
          onPress={handleGenerate}
          disabled={loading}
          style={({ pressed }) => [
            {
              opacity: pressed || loading ? 0.8 : 1,
              transform: [{ scale: pressed || loading ? 0.98 : 1 }],
            },
          ]}
        >
          <View className="bg-primary rounded-lg py-4 items-center justify-center flex-row gap-2">
            {loading && <ActivityIndicator color="white" />}
            <Text className="text-white font-bold text-base">
              {loading ? "Генерация..." : "Сгенерировать промпт"}
            </Text>
          </View>
        </Pressable>

        <View style={{ height: 20 }} />
      </ScrollView>
    </ScreenContainer>
  );
}
