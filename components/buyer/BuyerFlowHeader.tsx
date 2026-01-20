import { StyleSheet, Text, View } from "react-native";

const lineHeight = 3;

export default function BuyerFlowHeader({
  title,
  stepNUmber,
  maxSteps,
}: {
  title: string;
  stepNUmber: number;
  maxSteps: number;
}) {
  return (
    <View>
      <View
        style={{
          width: "100%",
          height: lineHeight,
          backgroundColor: "#c2c2c2ff",
          borderRadius: 20,
          marginVertical: 20,
        }}
      >
        <View
          style={{
            width: `${(stepNUmber / maxSteps) * 100}%`,
            height: lineHeight,
            backgroundColor: "#BBC553",
          }}
        ></View>
      </View>
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.steps}>
          {stepNUmber}/{maxSteps}
        </Text>
      </View>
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
    fontSize: 18,
    fontWeight: "500",
    color: "white",
  },
  steps: {
    fontSize: 18,
    fontWeight: "500",
    color: "#BBC553",
  },
});
