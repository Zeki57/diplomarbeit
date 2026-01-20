import { StyleSheet, Text, View } from "react-native";
import Badge from "../ui/Badge";

export default function CarMainInfo() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>BMW f30 320d</Text>
        <Text style={styles.price}>31.000 €</Text>
      </View>
      <Badge title="Live" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "900",
    color: "white",
    marginBottom: 7,
  },
  price: {
    fontSize: 16,
    fontWeight: "900",
    color: "white",
  },
});
