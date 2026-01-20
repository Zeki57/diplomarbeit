import { AntDesign } from "@expo/vector-icons";
import { Stack, router } from "expo-router";
import { TouchableOpacity } from "react-native";

function goBack() {
  router.back();
}

export default function BuyerLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "#0F0F0F" },
        headerLeft(props) {
          return (
            <TouchableOpacity onPress={() => goBack()}>
              <AntDesign name="arrow-left" size={20} color="white" />
            </TouchableOpacity>
          );
        },
        title: "Käuferdaten",
        headerTitleStyle: {
          fontSize: 16,
          fontWeight: "600",
          color: "white",
        },
        contentStyle: { backgroundColor: "#0F0F0F" },
      }}
    />
  );
}
