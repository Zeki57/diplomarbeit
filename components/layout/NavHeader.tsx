import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function NavHeader({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onPress}>
        <View style={styles.navItem}>
          <Ionicons name="arrow-back" size={22} color="white" />
        </View>
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.spacer}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 15,
  },
  navItem: {
    width: 45,
    height: 45,
    borderRadius: 100,
    backgroundColor: "#1c1c1cff",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 15,
    color: "white",
    fontWeight: "600",
  },
  spacer: {
    width: 45,
  },
});
