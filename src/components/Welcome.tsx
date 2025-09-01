import { View, Text, Image } from "react-native";

interface Props {
  userName: string;
}

const Welcome = ({ userName }: Props) => {
  return (
    <View className="flex-row items-center gap-4 flex-1">
      <Image
        source={require("../assets/images/person.jpg")}
        className="w-16 h-16 rounded-full"
      />
      <Text className="text-white font-semibold">Olá, {userName}!</Text>
    </View>
  );
};
export default Welcome;
