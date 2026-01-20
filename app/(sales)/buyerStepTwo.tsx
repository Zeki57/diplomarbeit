import BuyerFlowHeader from "@/components/buyer/BuyerFlowHeader";
import ToggleRow from "@/components/buyer/ToggleRow";
import FormTextField from "@/components/forms/FormField";
import { Container } from "@/components/layout/Container";
import AppButton from "@/components/ui/AppButton";
import FilePreview from "@/components/ui/FilePreview";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

function EditHeader({ title }: { title: string }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
      <Text style={{ fontSize: 15, fontWeight: "900", color: "white" }}>
        {title}
      </Text>
      <TouchableOpacity>
        <AntDesign name="edit" size={20} color="#BBC553" />
      </TouchableOpacity>
    </View>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
      <Text style={{ fontSize: 14, fontWeight: "600", color: "white" }}>
        {label}
      </Text>
      <Text style={{ fontSize: 12, fontWeight: "300", color: "white" }}>
        {value}
      </Text>
    </View>
  );
}

export default function BuyerStepTwo() {
  const [isRabSwitchOn, setIsRabSwitchOn] = useState(false);
  const [isFinSwitchOn, setIsFinSwitchOn] = useState(false);
  const [isBankSwitchOn, setIsBankSwitchOn] = useState(false);
  const [isDocSwitchOn, setIsDocSwitchOn] = useState(false);

  return (
    <SafeAreaProvider>
      <Container>
        <BuyerFlowHeader title="Daten ergänzen" stepNUmber={2} maxSteps={3} />

        {/* Toggle Rows */}
        <ToggleRow
          label="Rabatt"
          iconSource="file"
          switchIsOn={(state) => {
            setIsRabSwitchOn(state);
          }}
        />
        {isRabSwitchOn && (
          <FormTextField
            placeholder="Prozent eingeben z.B. `10%`"
            trailingIconUri=""
          />
        )}
        <ToggleRow
          label="Finanzierung"
          iconSource="more"
          switchIsOn={(state) => {
            setIsFinSwitchOn(state);
          }}
        />
        {isFinSwitchOn && (
          <View style={{ gap: 10 }}>
            <FormTextField placeholder="Referenznummer" />
            <FormTextField placeholder="IBAN eingeben" />
          </View>
        )}

        <ToggleRow
          label="Bank Überweisung"
          iconSource="wifi"
          switchIsOn={(state) => {
            setIsBankSwitchOn(state);
          }}
        />
        <ToggleRow
          label="Dokument per E-Mail"
          iconSource="printer"
          switchIsOn={(state) => {
            setIsDocSwitchOn(state);
          }}
        />

        {/* Verkäufer Eingaben */}
        <View style={styles.sellerWrapper}>
          <EditHeader title="Verkäufer Eingaben" />
          <View style={{ gap: 10, marginTop: 20 }}>
            <SummaryRow label="Firma" value="T&A Autoshop GmbH" />
            <SummaryRow label="Adresse" value="Schwefel 28a, 6850 Dornbirn" />
            <SummaryRow label="UID-Nr." value="ATU123556789" />
          </View>
        </View>

        {/* Käufer Eingaben */}
        <View style={styles.sellerWrapper}>
          <EditHeader title="Käufer Eingaben" />
          <View style={{ gap: 10, marginTop: 20 }}>
            <SummaryRow label="Name" value="Diego Zechner" />
            <SummaryRow label="E-Mail Adresse" value="zechnerdiego@gmail.com" />
            <SummaryRow label="Tel. Nr." value="06601248192" />
            <SummaryRow label="Adresse" value="Schulgasse 7, 6850 Dornbirn" />
            <SummaryRow label="Geburtsdatum" value="01.12.2000" />
          </View>
        </View>

        {/* Daten Vorschau */}
        <View style={{ flexDirection: "row", gap: 20, marginTop: 20 }}>
          <FilePreview fileName="Kaufvertrag" />
          <FilePreview fileName="Rechnung" />
        </View>

        {/* App Button */}
        <AppButton
          title="Weiter"
          onPress={() => {
            router.push("/(sales)/buyerStepThree");
          }}
        />
      </Container>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  sellerWrapper: {
    marginTop: 40,
  },
});
