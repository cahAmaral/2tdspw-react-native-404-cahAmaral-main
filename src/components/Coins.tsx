import { View, Text, Image } from "react-native";

const Coins = () => {
  return (
    <View className="flex-row bg-blue-950 border-blue-400 border rounded-xl items-center py-2 px-4 gap-2">
      <Image source={require("../assets/images/garnet.png")} />
      <Text className="text-white font-semibold">2000</Text>
    </View>
  );
};

export default Coins;
