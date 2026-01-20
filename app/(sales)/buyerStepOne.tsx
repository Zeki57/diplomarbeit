import BuyerCarPreview from "@/components/buyer/BuyerCarPreview";
import BuyerFlowHeader from "@/components/buyer/BuyerFlowHeader";
import FormSection from "@/components/forms/FormSection";
import AppButton from "@/components/ui/AppButton";
import type { BuyerFormValues } from "@/types/buyer";
import { parseLicenseText } from "@/utils/parseLicenseText";
import { AntDesign } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { extractTextFromImage, isSupported } from "expo-text-extractor";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function buyerStepOne() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [fieldForm, setFieldForm] = useState<string>("privat");

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [form, setForm] = useState<BuyerFormValues>({
    firstName: "",
    lastName: "",
    street: "",
    zip: "",
    city: "",
    country: "",
    birthDate: "",
  });

  function updateField<K extends keyof BuyerFormValues>(
    field: K,
    value: string
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleScanLicense() {
    try {
      if (!isSupported) {
        Alert.alert(
          "Nicht unterstützt",
          "Text-Erkennung wird auf diesem Gerät nicht unterstützt."
        );
        return;
      }

      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Kamera gesperrt",
          "Bitte erlaube den Kamerazugriff, um den Führerschein zu scannen."
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        quality: 0.7,
        allowsEditing: true,
      });

      if (result.canceled || !result.assets?.[0]?.uri) {
        return;
      }

      const uri = result.assets[0].uri;

      // OCR: Text aus Bild
      const lines = await extractTextFromImage(uri); // string[]
      console.log("OCR RESULT:", lines);
      const fullText = lines.join("\n");
      console.log("OCR RESULT:\n", fullText);

      // Text -> Felder mappen
      const parsed = parseLicenseText(fullText);

      setForm((prev) => ({
        ...prev,
        ...parsed,
      }));
    } catch (err) {
      console.error(err);
      Alert.alert(
        "Fehler",
        "Der Führerschein konnte nicht automatisch gelesen werden. Bitte gib die Daten manuell ein."
      );
    }
  }

  function handleToggle(e: string) {
    setFieldForm(e);
  }
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ height: "100%", paddingHorizontal: 20 }}>
        <ScrollView
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          style={{ flex: 1, height: "100%" }}
        >
          <View style={{ flex: 1, gap: 20 }}>
            <BuyerFlowHeader
              title="Auto Übersicht"
              stepNUmber={1}
              maxSteps={3}
            />
            <BuyerCarPreview
              title="BMW f30 320d"
              vinNumber="WBA1236836AHD836"
              price="31.000 €"
            />
            <View>
              <Text style={styles.title}>Käuferdaten erfassen</Text>

              <View style={{ flexDirection: "row", gap: 20, marginBottom: 20 }}>
                <TouchableOpacity onPress={() => handleToggle("privat")}>
                  <Text
                    style={
                      fieldForm === "privat"
                        ? { color: "#a6af43ff", fontWeight: "600" }
                        : { color: "white", fontWeight: "600" }
                    }
                  >
                    Privat
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleToggle("firma")}>
                  <Text
                    style={
                      fieldForm === "firma"
                        ? { color: "#a6af43ff", fontWeight: "600" }
                        : { color: "white", fontWeight: "600" }
                    }
                  >
                    Firma
                  </Text>
                </TouchableOpacity>
              </View>
              <FormSection values={form} onChange={updateField} />
            </View>
          </View>

          <View style={styles.ocrRow}>
            <TouchableOpacity onPress={handleScanLicense}>
              <AntDesign name="plus-circle" size={24} color={"#BBC553"} />
            </TouchableOpacity>
            <Text style={styles.text}>Führerschein scannen (OCR)</Text>
          </View>

          <AppButton
            title="weiter"
            onPress={() => {
              router.push({ pathname: "/buyerStepTwo" });
            }}
          />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {},
  title: {
    color: "white",
    fontWeight: "600",
    fontSize: 20,
    marginTop: 10,
    marginBottom: 25,
  },
  text: {
    color: "white",
  },
  ocrRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    marginTop: 20,
  },
});
