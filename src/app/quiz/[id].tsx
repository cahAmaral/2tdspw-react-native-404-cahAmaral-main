import GradientBackground from "@/components/ui/GradientBackground";
import { Redirect, Stack, useLocalSearchParams } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";

const QuizScreen = () => {
  const { id } = useLocalSearchParams();

  if (!id) {
    return <Redirect href={"/"} />;
  }

  return (
    <GradientBackground>
      <Stack.Screen options={{ title: `${id}`, headerTitleAlign: "center" }} />
      <View className="flex-1 px-6 pt-12">
        <Text className="text-white text-2xl font-bold mb-8 text-center">
          Pergunta do quiz?
        </Text>

        <TouchableOpacity
          onPress={() => {}}
          className={`py-4 px-3 rounded-lg mb-4 bg-white/20`}
        >
          <Text className="text-white text-lg">Opcao 1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {}}
          className={`py-4 px-3 rounded-lg mb-4 bg-white/20`}
        >
          <Text className="text-white text-lg">Opcao 2</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {}}
          className={`py-4 px-3 rounded-lg mb-4 bg-white/20`}
        >
          <Text className="text-white text-lg">Opcao 3</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {}}
          className={`py-4 px-3 rounded-lg mb-4 bg-white/20`}
        >
          <Text className="text-white text-lg">Opcao 4</Text>
        </TouchableOpacity>
      </View>
    </GradientBackground>
  );
};

export default QuizScreen;
