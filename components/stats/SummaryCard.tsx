import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";

const SUMMARY_CARDS = [
  { label: "Bestand", value: 120, description: "im Verkauf" },
  { label: "Aufgaben", value: 10, description: "offen" },
  { label: "Termine", value: 4, description: "heute" },
];

export default function SummaryCard() {
  return (
    <View style={styles.summaryRow}>
      {SUMMARY_CARDS.map((card) => (
        <LinearGradient
          key={card.label}
          colors={["#151515", "rgba(67,67,67,0.44)"]} // dein Figma-Gradient
          start={{ x: 0, y: 0 }} // oben links
          end={{ x: 1, y: 1 }} // unten rechts
          style={styles.summaryCard}
        >
          <Text style={styles.summaryLabel}>{card.label}</Text>
          <Text style={styles.summaryValue}>{card.value}</Text>
          <Text style={styles.summaryDescription}>{card.description}</Text>
        </LinearGradient>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#1F1F1F",
  },
  summaryLabel: {
    color: "#D1D5DB",
    fontSize: 15,
    marginBottom: 12,
  },
  summaryValue: {
    color: "#BBC553",
    fontSize: 32,
    fontWeight: "700",
  },
  summaryDescription: {
    color: "#9CA3AF",
    marginTop: 6,
    fontSize: 13,
  },
});
