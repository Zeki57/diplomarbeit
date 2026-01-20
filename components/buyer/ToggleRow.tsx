import { AntDesign } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import SwitchComponent from "../ui/Switch";

type ToggleRowProps = {
  label: string;
  iconSource: keyof typeof AntDesign.glyphMap;
  switchIsOn: (e: boolean) => void;
};

export default function ToggleRow({
  iconSource,
  label,
  switchIsOn,
}: ToggleRowProps) {
  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 30 }}>
        <AntDesign name={iconSource} size={18} color={"white"} />
        <Text style={styles.labelStyle}>{label}</Text>
      </View>
      <SwitchComponent switchIsOn={switchIsOn} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  labelStyle: {
    color: "white",
    fontSize: 15,
    fontWeight: "600",
  },
});
