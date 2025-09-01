import Coins from "@/components/Coins";
import GradientBackground from "@/components/ui/GradientBackground";
import Welcome from "@/components/Welcome";
import { Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";

const Home = () => {
  const router = useRouter();

  function handleSinglePlayer() {
    router.push({
      pathname: "/quiz/[id]",
      params: {
        id: "random",
      },
    });
  }

  return (
    <GradientBackground>
      <View className="flex-row items-center">
        <Welcome userName="Professor" />
        <Coins />
      </View>

      <View className="flex-row gap-4 h-48">
        <Link href={"/add-quiz"} asChild>
          <TouchableOpacity className="flex-1 bg-green-400 rounded-2xl justify-center items-center">
            <Ionicons name="add" size={64} color={"#fff"} />
            <Text className="text-white">Criar Quiz</Text>
          </TouchableOpacity>
        </Link>
        <TouchableOpacity
          className="flex-1 bg-purple-500 rounded-2xl justify-center items-center"
          onPress={handleSinglePlayer}
        >
          <Ionicons name="person" size={64} color={"#fff"} />
          <Text className="text-white">Single Player</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 bg-orange-500 rounded-2xl justify-center items-center">
          <Ionicons name="people" size={64} color={"#fff"} />
          <Text className="text-white">Multi Player</Text>
        </TouchableOpacity>
      </View>
    </GradientBackground>
  );
};
export default Home;
