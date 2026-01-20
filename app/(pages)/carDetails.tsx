import CarDescriptionSection from "@/components/car/CarDescriptionSection";
import CarImageCarousel from "@/components/car/CarImageCarousel";
import CarMainInfo from "@/components/car/CarMainInfo";
import CarSpecItemGrid from "@/components/car/CarSpecsSection";
import { Container } from "@/components/layout/Container";
import NavHeader from "@/components/layout/NavHeader";
import AppButton from "@/components/ui/AppButton";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

const IMAGES = [
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
  "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800",
];

const descriptionText =
  "Auto hat mehrere Kratzer an der Karosserie (Kotflügel, Motorhaube und Heck). Innenraum in einem schlechtem Zustand. Folgende Sachen müssen gewechselt werden. mehrere Kratzer an der Karosserie (Kotflügel, Motorhaube und Heck mehrere Kratzer an der Karosserie (Kotflügel, Motorhaube und Heck";

function Divider({ title }: { title: string }) {
  return (
    <View
      style={{
        marginVertical: 16,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <Text style={{ fontSize: 15, fontWeight: "500", color: "white" }}>
          {title}
        </Text>

        <TouchableOpacity
          onPress={() => {}}
          style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
        >
          <Text style={{ fontSize: 13, fontWeight: "600", color: "#969696ff" }}>
            alles anzeigen
          </Text>
          <AntDesign name="right" size={12} color="#969696ff" />
        </TouchableOpacity>
      </View>

      <View
        style={{
          height: 1.5,
          width: "100%",
          backgroundColor: "#434343ff",
        }}
      />
    </View>
  );
}

export default function CarDetailsScreen() {
  return (
    <Container>
      <NavHeader title="Auto Übersicht" onPress={router.back} />

      <CarMainInfo />

      <CarImageCarousel images={IMAGES} arrival="Eingetroffen am 20.11.2025" />

      <Divider title="Beschreibung" />

      <CarSpecItemGrid />

      <Divider title="Vormerkungen" />

      <CarDescriptionSection
        description={descriptionText}
        onPressAttachment={() => console.log("Anhang gedrückt")}
        user="Zeki Aksoy, 13.12.2025"
      />

      <AppButton
        title="verkauf starten"
        onPress={() =>
          router.push({
            pathname: "/(sales)/buyerStepOne",
          })
        }
      />
    </Container>
  );
}
