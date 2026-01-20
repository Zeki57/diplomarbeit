import { useState } from "react";
import { Switch } from "react-native";

export default function SwitchComponent({
  switchIsOn,
}: {
  switchIsOn: (e: boolean) => void;
}) {
  const [isOn, setIsOn] = useState(false);
  function toggleSwitch() {
    setIsOn((previousState) => !previousState);
    switchIsOn(!isOn);
  }
  return (
    <Switch
      value={isOn}
      onValueChange={toggleSwitch}
      trackColor={{ false: "#6C6C6C", true: "#BBC553" }}
      thumbColor={isOn ? "#FFFFFF" : "#FFFFFF"}
      style={{ transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }] }}
    />
  );
}
