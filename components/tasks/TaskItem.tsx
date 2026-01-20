import { AntDesign } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

function Badge({ title, icon }: { title: string; icon?: string }) {
  return (
    <View style={styles.badgeContainer}>
      <Text style={styles.badgeTitle}>{title}</Text>
    </View>
  );
}

function InfoRow({
  title,
  icon,
}: {
  title: string;
  icon?: keyof typeof AntDesign.glyphMap;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <AntDesign name={icon} size={20} color="white" />
      <Text style={{ fontSize: 12, fontWeight: "600", color: "white" }}>
        {title}
      </Text>
    </View>
  );
}

export default function TaskItemGrid({
  title,
  vinNumber,
  onPress,
  badge,
  infoRow,
}: {
  title: string;
  vinNumber: string;
  onPress: () => void;
  badge?: string;
  infoRow?: string;
}) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.vinNumber}>VIN: {vinNumber}</Text>
      <View style={styles.badgeRow}>
        <Badge title="Innenraum" />
        <Badge title="Außenraum" />
        <Badge title="Motorraum" />
      </View>
      <View style={styles.infoRow}>
        <InfoRow title="Parkplatz 32" icon="flag" />
        <InfoRow title="18.12.2028" icon="calendar" />
        <View
          style={{
            padding: 7,
            borderRadius: 999,
            backgroundColor: "#BBC553",
            marginLeft: "auto",
          }}
        >
          <AntDesign name="right" size={15} color="black" />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#252323ff",
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "600",
  },
  vinNumber: {
    color: "#838383",
    fontSize: 10,
    fontWeight: "600",
  },
  badgeContainer: {
    paddingHorizontal: 13,
    paddingVertical: 5,
    backgroundColor: "#4A4A4A",
    borderRadius: 999,
    marginVertical: 15,
  },
  badgeTitle: {
    color: "#848F98",
    fontSize: 10,
    fontWeight: "700",
  },
  badgeRow: {
    flexDirection: "row",
    gap: 10,
  },
  infoRow: {
    flexDirection: "row",
    gap: 15,
  },
});
