import { Stack } from "expo-router";
import "../global.css";
import { StatusBar, useColorScheme } from "react-native";
import { Colors } from "@/constants/color";

export default function RootLayout() {
  const colorScheme = useColorScheme() === "dark" ? "dark" : "light";
  const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <>
      <StatusBar barStyle="auto" animated />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.navColor },
          headerTintColor: "#ffff",
        }}
      >
        <Stack.Screen name="index" options={{ title: "Home" }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
        <Stack.Screen
          name="restaurants/[id]"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </>
  );
}
