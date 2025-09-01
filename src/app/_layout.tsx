import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text } from "react-native";
import "../global.css";

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from "expo-router";

export default function RootLayout() {
  return <RootLayoutNav />;
}

function RootLayoutNav() {
  return (
    <>
      <Stack
        screenOptions={{
          headerTransparent: true,
          headerTintColor: "#fff",
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="add-quiz"
          options={{
            headerTitle: () => (
              <Text className="text-white font-semibold text-xl">
                Adicionar novo Quiz
              </Text>
            ),
          }}
        />
      </Stack>
      <StatusBar style="light" />
    </>
  );
}
