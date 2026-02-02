import { ScrollView, Text, View, Pressable, FlatList, Alert } from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface SavedPrompt {
  id: string;
  type: "photo" | "cinema";
  prompt: string;
  createdAt: string;
}

export default function HistoryScreen() {
  const router = useRouter();
  const colors = useColors();
  const [prompts, setPrompts] = useState<SavedPrompt[]>([]);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadPrompts();
    }, [])
  );

  const loadPrompts = async () => {
    try {
      setLoading(true);
      const saved = await AsyncStorage.getItem("savedPrompts");
      if (saved) {
        setPrompts(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Error loading prompts:", error);
    } finally {
      setLoading(false);
    }
  };

  const deletePrompt = async (id: string) => {
    try {
      const updated = prompts.filter((p) => p.id !== id);
      await AsyncStorage.setItem("savedPrompts", JSON.stringify(updated));
      setPrompts(updated);
    } catch (error) {
      Alert.alert("Ошибка", "Не удалось удалить промпт");
    }
  };

  const clearAll = async () => {
    Alert.alert(
      "Подтверждение",
      "Вы уверены, что хотите удалить всю историю?",
      [
        { text: "Отмена", onPress: () => {} },
        {
          text: "Удалить",
          onPress: async () => {
            try {
              await AsyncStorage.removeItem("savedPrompts");
              setPrompts([]);
            } catch (error) {
              Alert.alert("Ошибка", "Не удалось очистить историю");
            }
          },
        },
      ]
    );
  };

  const viewPrompt = (prompt: SavedPrompt) => {
    router.push({
      pathname: "/prompt-result",
      params: { prompt: prompt.prompt, type: prompt.type },
    });
  };

  const PromptItem = ({ item }: { item: SavedPrompt }) => (
    <Pressable
      onPress={() => viewPrompt(item)}
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
    >
      <View className="bg-surface border border-border rounded-lg p-4 mb-3">
        <View className="flex-row items-center justify-between mb-2">
          <View className="flex-row items-center gap-2">
            <Text className="text-lg">
              {item.type === "photo" ? "📷" : "🎬"}
            </Text>
            <Text className="text-sm font-semibold text-foreground">
              {item.type === "photo" ? "Фото-промпт" : "Кино-промпт"}
            </Text>
          </View>
          <Pressable
            onPress={() => deletePrompt(item.id)}
            style={({ pressed }) => [{ opacity: pressed ? 0.5 : 1 }]}
          >
            <Text className="text-lg text-error">✕</Text>
          </Pressable>
        </View>
        <Text className="text-xs text-muted mb-2">
          {new Date(item.createdAt).toLocaleDateString("ru-RU", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
        <Text className="text-sm text-foreground line-clamp-3">
          {item.prompt.substring(0, 150)}...
        </Text>
      </View>
    </Pressable>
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
        <Text className="text-lg font-bold text-foreground">История</Text>
        {prompts.length > 0 && (
          <Pressable
            onPress={clearAll}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          >
            <Text className="text-lg text-error font-semibold">Очистить</Text>
          </Pressable>
        )}
        {prompts.length === 0 && <View style={{ width: 60 }} />}
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1 px-6 py-6">
        {loading ? (
          <View className="flex-1 items-center justify-center">
            <Text className="text-muted">Загрузка...</Text>
          </View>
        ) : prompts.length === 0 ? (
          <View className="flex-1 items-center justify-center gap-4">
            <Text className="text-4xl">📭</Text>
            <Text className="text-lg font-semibold text-foreground">
              История пуста
            </Text>
            <Text className="text-sm text-muted text-center">
              Сохраняйте промпты при их создании, чтобы они появились здесь
            </Text>
          </View>
        ) : (
          <FlatList
            data={prompts}
            renderItem={PromptItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
