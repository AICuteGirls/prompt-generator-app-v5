import { ScrollView, Text, View, Pressable, Share, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import * as Clipboard from "expo-clipboard";

export default function PromptResultScreen() {
  const router = useRouter();
  const colors = useColors();
  const params = useLocalSearchParams();
  const [copied, setCopied] = useState(false);

  const prompt = params.prompt as string;
  const type = params.type as string;

  const handleCopy = async () => {
    try {
      await Clipboard.setStringAsync(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      Alert.alert("Ошибка", "Не удалось скопировать промпт");
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: prompt,
        title: `${type === "photo" ? "Фото" : "Кино"}-промпт`,
      });
    } catch (error) {
      Alert.alert("Ошибка", "Не удалось поделиться промптом");
    }
  };

  const handleNew = () => {
    router.back();
  };

  return (
    <ScreenContainer className="p-0">
      <View className="flex-row items-center justify-between px-6 py-4 bg-surface border-b border-border">
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
        >
          <Text className="text-lg text-primary font-semibold">‹ Назад</Text>
        </Pressable>
        <Text className="text-lg font-bold text-foreground">Результат</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1 px-6 py-6 gap-4">
        {/* Success Message */}
        <View className="bg-success/10 border border-success/20 rounded-lg p-4">
          <Text className="text-sm font-semibold text-success">
            ✓ Промпт успешно сгенерирован!
          </Text>
        </View>

        {/* Prompt Type Badge */}
        <View className="flex-row gap-2">
          <View className="bg-primary/10 rounded-full px-3 py-1">
            <Text className="text-xs font-semibold text-primary">
              {type === "photo" ? "📷 Фото-промпт" : "🎬 Кино-промпт"}
            </Text>
          </View>
        </View>

        {/* Prompt Content */}
        <View className="bg-surface border border-border rounded-lg p-4 gap-3">
          <Text className="text-xs font-semibold text-muted uppercase">
            Структурированный промпт
          </Text>
          <Text className="text-sm text-foreground leading-relaxed">
            {prompt}
          </Text>
        </View>

        {/* Action Buttons */}
        <View className="gap-3 mt-4">
          {/* Copy Button */}
          <Pressable
            onPress={handleCopy}
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.8 : 1,
                transform: [{ scale: pressed ? 0.98 : 1 }],
              },
            ]}
          >
            <View className="bg-primary rounded-lg py-3 items-center justify-center flex-row gap-2">
              <Text className="text-white font-bold text-base">
                {copied ? "✓ Скопировано" : "📋 Скопировать"}
              </Text>
            </View>
          </Pressable>

          {/* Share Button */}
          <Pressable
            onPress={handleShare}
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.8 : 1,
                transform: [{ scale: pressed ? 0.98 : 1 }],
              },
            ]}
          >
            <View className="bg-surface border border-border rounded-lg py-3 items-center justify-center flex-row gap-2">
              <Text className="text-foreground font-bold text-base">
                🔗 Поделиться
              </Text>
            </View>
          </Pressable>

          {/* New Prompt Button */}
          <Pressable
            onPress={handleNew}
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.8 : 1,
                transform: [{ scale: pressed ? 0.98 : 1 }],
              },
            ]}
          >
            <View className="bg-surface border border-border rounded-lg py-3 items-center justify-center flex-row gap-2">
              <Text className="text-foreground font-bold text-base">
                ➕ Новый промпт
              </Text>
            </View>
          </Pressable>
        </View>

        {/* Info Section */}
        <View className="bg-primary/10 border border-primary/20 rounded-lg p-4 mt-4">
          <Text className="text-xs font-semibold text-primary mb-2">
            💡 Совет
          </Text>
          <Text className="text-sm text-foreground leading-relaxed">
            Скопируйте этот промпт и используйте его в своём любимом генераторе изображений (Midjourney, Stable Diffusion, DALL-E и др.).
          </Text>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </ScreenContainer>
  );
}
