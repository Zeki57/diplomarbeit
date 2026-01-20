import { AntDesign } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function FilePreview({ fileName }: { fileName: string }) {
  return (
    <TouchableOpacity style={styles.container}>
      <AntDesign name="file" size={35} color="white" />
      <View>
        <Text style={styles.mainText}>{fileName}</Text>
        <Text style={styles.secondaryText}>Vorschau</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    backgroundColor: "#1A1A1A",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    padding: 18,
  },
  mainText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  secondaryText: {
    color: "#898989",
    fontSize: 15,
    fontWeight: "300",
  },
});
