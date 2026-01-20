import { AntDesign } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  user: string;
  description: string;
  onPressAttachment?: () => void;
};

export default function CarDescriptionSection({
  user,
  description,
  onPressAttachment,
}: Props) {
  return (
    <View style={styles.container}>
      {/* Aufbereiterzeile: Icon + "Aufbereiter" + user */}
      <View style={styles.labelRow}>
        <AntDesign name="user" size={23} color="white" />
        <Text style={styles.label}>Aufbereiter: </Text>
        <Text style={styles.user}>{user}</Text>
      </View>

      <View>
        {/* Titelzeile: Icon + "Beschreibung" */}
        <View style={styles.labelRow}>
          <AntDesign name="file" size={22} color="#E5E7EB" />
          <Text style={styles.label}>Beschreibung</Text>
        </View>

        {/* Beschreibungstext-Box */}
        <View style={styles.descriptionBox}>
          <Text style={styles.descriptionText}>{description}</Text>
        </View>
      </View>

      {/* Anhang-Button */}
      <TouchableOpacity activeOpacity={0.85} onPress={onPressAttachment}>
        <LinearGradient
          colors={["#212121", "#434242"]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.attachmentButton}
        >
          <View style={styles.attachmentContent}>
            <View style={styles.attachmentLeft}>
              <AntDesign name="folder" size={20} color="#F9FAFB" />
              <Text style={styles.attachmentText}>Anhang</Text>
            </View>

            <AntDesign name="right" size={18} color="#E5E7EB" />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 25,
  },
  user: {
    flex: 1,
    textAlign: "right",
    fontSize: 12,
    fontWeight: "500",
    color: "#F9FAFB",
  },

  // "Beschreibung/Aufbereiter/Anhang"-Label
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#949494",
  },

  // graue Textbox
  descriptionBox: {
    marginTop: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#3F3F46",
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  descriptionText: {
    fontSize: 12,
    lineHeight: 20,
    color: "#F9FAFB",
    fontWeight: "400",
  },

  // Anhang-Button
  attachmentButton: {
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  attachmentContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  attachmentLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },
  attachmentText: {
    fontSize: 15,
    fontWeight: "500",
    color: "white",
  },
});
