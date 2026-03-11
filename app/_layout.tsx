import { Kanit_400Regular, Kanit_700Bold, useFonts } from "@expo-google-fonts/kanit";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Kanit_400Regular,
    Kanit_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }
  return (
    <Stack screenOptions={{
      headerStyle: {
        backgroundColor: "#1889da"
      },
      headerTitleStyle: {
        fontFamily: "Kanit_700Bold",
        color: "#fff",
        fontSize: 20,
      },
      headerTintColor: "#fff",
      headerBackButtonDisplayMode: "minimal",
      headerTitleAlign: "center",
    }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="run" options={{ title: "Run Tracker" }} />
      <Stack.Screen name="add" options={{ title: "เพิ่มการวิ่ง" }} />
      <Stack.Screen name="[id]" options={{ title: "รายละเอียดการวิ่ง" }} />
    </Stack>
  )
}
