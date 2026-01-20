import { Container } from "@/components/layout/Container";
import StatsBarChartScreen from "@/components/stats/ChartCard";
import SummaryCard from "@/components/stats/SummaryCard";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  return (
    <Container>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white", fontSize: 20, fontWeight: 900 }}>
          T&A Autoshop
        </Text>
        <TouchableOpacity
          onPress={() => router.replace({ pathname: "/(tabs)/more" })}
          style={{
            height: 40,
            width: 40,
            borderRadius: 20,
            backgroundColor: "white",
          }}
        ></TouchableOpacity>
      </View>

      <SummaryCard />

      <StatsBarChartScreen />
    </Container>
  );
}
