import { Colors } from "@/constants/color";
import { Stack } from "expo-router";
import { StatusBar, useColorScheme } from "react-native";
import "../global.css";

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
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="restaurants/[id]"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="menus/[id]"
          options={{
            presentation: "fullScreenModal",
            animation: "slide_from_bottom",
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="orders/[id]"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </>
  );
}
