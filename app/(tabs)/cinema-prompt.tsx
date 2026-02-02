import { ScrollView, Text, View, TextInput, TouchableOpacity, Pressable, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

interface CinemaPromptData {
  initialIdea: string;
  timeWeather: string;
  emotionalVector: string;
  cameraAngle: string;
  depthComposition: string;
  keyLight: string;
  fillLight: string;
  backLight: string;
  practicalLights: string;
  atmosphere: string;
  cameraMovement: string;
  colorPalette: string;
  opticsTexture: string;
  storytelling: string;
}

export default function CinemaPromptScreen() {
  const router = useRouter();
  const colors = useColors();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<CinemaPromptData>({
    initialIdea: "",
    timeWeather: "",
    emotionalVector: "",
    cameraAngle: "",
    depthComposition: "",
    keyLight: "",
    fillLight: "",
    backLight: "",
    practicalLights: "",
    atmosphere: "",
    cameraMovement: "",
    colorPalette: "",
    opticsTexture: "",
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

      const generatedPrompt = buildCinemaPrompt(data);

      // Navigate to result screen with generated prompt
      router.push({
        pathname: "/prompt-result",
        params: { prompt: generatedPrompt, type: "cinema" },
      });
    } catch (error) {
      alert("Ошибка при генерации промпта");
    } finally {
      setLoading(false);
    }
  };

  const buildCinemaPrompt = (formData: CinemaPromptData): string => {
    const sections = [
      `Time & Weather: ${formData.timeWeather || "Professional lighting conditions"}`,
      `Emotional Vector: ${formData.emotionalVector || "Cinematic mood"}`,
      `Camera Angle & Lens: ${formData.cameraAngle || "Professional framing"}`,
      `Depth & Composition: ${formData.depthComposition || "Layered composition"}`,
      `Key Light: ${formData.keyLight || "Professional key light setup"}`,
      `Fill Light: ${formData.fillLight || "Balanced fill light"}`,
      `Back/Rim Light: ${formData.backLight || "Cinematic rim lighting"}`,
      `Practical/Accent Lights: ${formData.practicalLights || "Motivated practical lights"}`,
      `Atmosphere: ${formData.atmosphere || "Cinematic atmosphere"}`,
      `Camera Movement: ${formData.cameraMovement || "Dynamic camera work"}`,
      `Color Palette: ${formData.colorPalette || "Cinematic color grading"}`,
      `Optics & Texture: ${formData.opticsTexture || "Professional optics"}`,
      `Storytelling Tip: ${formData.storytelling || "Captures the cinematic moment"}`,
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
        <Text className="text-lg font-bold text-foreground">Кино-промпт</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1 px-6 py-6 gap-6">
        {/* Initial Idea */}
        <FormField
          label="Ваша идея *"
          placeholder="Опишите вашу кинематографичную идею..."
          value={data.initialIdea}
          onChangeText={(text) => setData({ ...data, initialIdea: text })}
          multiline
        />

        {/* Time & Weather */}
        <FormField
          label="Время суток и погода"
          placeholder="Например: золотой час, синий час, дождь, туман..."
          value={data.timeWeather}
          onChangeText={(text) => setData({ ...data, timeWeather: text })}
        />

        {/* Emotional Vector */}
        <FormField
          label="Эмоциональный вектор"
          placeholder="Какое настроение? Напряжение, спокойствие, триумф..."
          value={data.emotionalVector}
          onChangeText={(text) => setData({ ...data, emotionalVector: text })}
        />

        {/* Camera Angle & Lens */}
        <FormField
          label="Ракурс и линза"
          placeholder="Низкий угол, фокусное расстояние, глубина резкости..."
          value={data.cameraAngle}
          onChangeText={(text) => setData({ ...data, cameraAngle: text })}
          multiline
        />

        {/* Depth & Composition */}
        <FormField
          label="Глубина и композиция"
          placeholder="Слои, foreground/background, силуэты, параллакс..."
          value={data.depthComposition}
          onChangeText={(text) => setData({ ...data, depthComposition: text })}
          multiline
        />

        {/* Key Light */}
        <FormField
          label="Ключевой свет"
          placeholder="Характер, направление, цветовая температура, мотивация..."
          value={data.keyLight}
          onChangeText={(text) => setData({ ...data, keyLight: text })}
          multiline
        />

        {/* Fill Light */}
        <FormField
          label="Заполняющий свет"
          placeholder="Уровень относительно ключевого света, способ..."
          value={data.fillLight}
          onChangeText={(text) => setData({ ...data, fillLight: text })}
        />

        {/* Back/Rim Light */}
        <FormField
          label="Контровый/Rim свет"
          placeholder="Сила, цвет, подчёркивание силуэта..."
          value={data.backLight}
          onChangeText={(text) => setData({ ...data, backLight: text })}
        />

        {/* Practical Lights */}
        <FormField
          label="Практические источники"
          placeholder="Лампы в кадре, вывески, неон как сюжетные элементы..."
          value={data.practicalLights}
          onChangeText={(text) => setData({ ...data, practicalLights: text })}
          multiline
        />

        {/* Atmosphere */}
        <FormField
          label="Атмосфера"
          placeholder="Haze, дым, пар, пыль для объёма и лучей..."
          value={data.atmosphere}
          onChangeText={(text) => setData({ ...data, atmosphere: text })}
        />

        {/* Camera Movement */}
        <FormField
          label="Движение камеры"
          placeholder="Dolly, steadicam, crane, handheld, drone; скорость, функция..."
          value={data.cameraMovement}
          onChangeText={(text) => setData({ ...data, cameraMovement: text })}
          multiline
        />

        {/* Color Palette */}
        <FormField
          label="Цветовая палитра"
          placeholder="Дуальность цветов, комплементарные пары, монохроматика..."
          value={data.colorPalette}
          onChangeText={(text) => setData({ ...data, colorPalette: text })}
        />

        {/* Optics & Texture */}
        <FormField
          label="Оптика и текстура"
          placeholder="Анаморф/сферика, диффузия, флейры, зерно..."
          value={data.opticsTexture}
          onChangeText={(text) => setData({ ...data, opticsTexture: text })}
          multiline
        />

        {/* Storytelling */}
        <FormField
          label="Смысл сцены (Storytelling)"
          placeholder="Какую историю рассказывает эта сцена? Какие смыслы в ней заложены?"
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
