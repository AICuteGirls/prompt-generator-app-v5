import { ScrollView, Text, View, TextInput, Pressable, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import { trpc } from "@/lib/trpc";

export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const [idea, setIdea] = useState("");
  const [mode, setMode] = useState<"photo" | "cinema">("photo");

  const generateMutation = trpc.generatePrompt.useMutation();

  const handleGenerate = async () => {
    if (!idea.trim()) {
      alert("Пожалуйста, опишите вашу идею");
      return;
    }

    try {
      const result = await generateMutation.mutateAsync({
        idea: idea.trim(),
        type: mode,
      });

      router.push({
        pathname: "/prompt-result",
        params: { prompt: result.prompt, type: mode },
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Ошибка при генерации промпта. Пожалуйста, попробуйте снова.");
    }
  };

  const isLoading = generateMutation.isPending;

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
        {/* Exclusive Header Section */}
        <View className="bg-gradient-to-b from-primary to-primary/80 px-6 py-8 items-center">
          <Text className="text-sm font-semibold text-white/80 text-center mb-2">
            Эксклюзивно для
          </Text>
          <Text className="text-lg font-bold text-white text-center mb-1">
            Клуба «Нейротворцы PRO»
          </Text>
          <Text className="text-sm font-semibold text-white/90 text-center">
            Владимир "ПовелИИтель" Толгский
          </Text>
        </View>

        {/* Main Content */}
        <View className="flex-1 px-6 py-8 gap-6">
          {/* Welcome Section */}
          <View className="items-center gap-2">
            <Text className="text-3xl font-bold text-foreground">
              Prompt Generator
            </Text>
            <Text className="text-base text-muted text-center">
              Опишите идею — получите структурированный промпт
            </Text>
          </View>

          {/* Mode Selection */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-foreground">
              Выберите тип промпта
            </Text>
            <View className="flex-row gap-3">
              <Pressable
                onPress={() => setMode("photo")}
                disabled={isLoading}
                style={({ pressed }) => [
                  {
                    opacity: pressed || isLoading ? 0.8 : 1,
                    transform: [{ scale: pressed || isLoading ? 0.98 : 1 }],
                  },
                ]}
                className="flex-1"
              >
                <View
                  className={`rounded-lg py-3 px-4 items-center border-2 ${
                    mode === "photo"
                      ? "bg-primary border-primary"
                      : "bg-surface border-border"
                  }`}
                >
                  <Text
                    className={`text-lg font-bold ${
                      mode === "photo" ? "text-white" : "text-foreground"
                    }`}
                  >
                    📷 Фото
                  </Text>
                </View>
              </Pressable>

              <Pressable
                onPress={() => setMode("cinema")}
                disabled={isLoading}
                style={({ pressed }) => [
                  {
                    opacity: pressed || isLoading ? 0.8 : 1,
                    transform: [{ scale: pressed || isLoading ? 0.98 : 1 }],
                  },
                ]}
                className="flex-1"
              >
                <View
                  className={`rounded-lg py-3 px-4 items-center border-2 ${
                    mode === "cinema"
                      ? "bg-primary border-primary"
                      : "bg-surface border-border"
                  }`}
                >
                  <Text
                    className={`text-lg font-bold ${
                      mode === "cinema" ? "text-white" : "text-foreground"
                    }`}
                  >
                    🎬 Кино
                  </Text>
                </View>
              </Pressable>
            </View>
          </View>

          {/* Idea Input */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground">
              Ваша идея *
            </Text>
            <TextInput
              placeholder="Например: Модная фотосессия на фоне полной Луны"
              placeholderTextColor={colors.muted}
              value={idea}
              onChangeText={setIdea}
              multiline
              numberOfLines={4}
              className="bg-surface border border-border rounded-lg px-4 py-3"
              style={{
                color: colors.foreground,
                backgroundColor: colors.surface,
              }}
              editable={!isLoading}
            />
            <Text className="text-xs text-muted">
              Опишите вашу идею в несколько слов или предложений
            </Text>
          </View>

          {/* Generate Button */}
          <Pressable
            onPress={handleGenerate}
            disabled={isLoading}
            style={({ pressed }) => [
              {
                opacity: pressed || isLoading ? 0.8 : 1,
                transform: [{ scale: pressed || isLoading ? 0.98 : 1 }],
              },
            ]}
          >
            <View className="bg-primary rounded-lg py-4 items-center justify-center flex-row gap-2">
              {isLoading && <ActivityIndicator color="white" />}
              <Text className="text-white font-bold text-base">
                {isLoading ? "Генерация..." : "Сгенерировать промпт"}
              </Text>
            </View>
          </Pressable>

          {/* Info Section */}
          <View className="bg-primary/10 border border-primary/20 rounded-xl p-4">
            <Text className="text-xs font-semibold text-primary mb-2">
              ✨ Как это работает
            </Text>
            <Text className="text-sm text-foreground leading-relaxed">
              Напишите вашу идею, и AI автоматически создаст полный структурированный промпт с описанием камеры, освещения, композиции, одежды, действия и storytelling.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
