import { Container } from "@/components/layout/Container";
import TaskItem from "@/components/tasks/TaskItem";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const car = [
  {
    title: "Porsche 911",
    vinNumber: "WVWZZZ1JZ3W386752",
  },
  {
    title: "BMW f30 320d",
    vinNumber: "WVWZZZ1JZ3W386752",
  },
  {
    title: "Mercedes f30 320d",
    vinNumber: "WVWZZZ1JZ3W386752",
  },
];

function onPress() {
  router.push({
    pathname: "/(tasks)/taskDetail",
    params: { vinNumber: "WVWZZZ1JZ3W386752" },
  });
}

function SegmentedControl({ title }: { title: string }) {
  return (
    <TouchableOpacity style={styles.segmentedControl}>
      <Text style={styles.segmentedControlTitle}>{title}</Text>
    </TouchableOpacity>
  );
}

export default function Tasks() {
  const [selected, setSelected] = useState(false);

  return (
    <Container>
      <Text style={styles.headerTitle}>Aufgaben</Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          gap: 15,
        }}
      >
        <SegmentedControl title="Bevorstehend" />
        <SegmentedControl title="Überfällig" />
        <SegmentedControl title="Erledigt" />
      </View>

      {car.map((item, index) => (
        <TaskItem
          key={index}
          title={item.title}
          vinNumber={item.vinNumber}
          onPress={onPress}
        />
      ))}
    </Container>
  );
}

const styles = StyleSheet.create({
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  segmentedControl: {
    flex: 1,
    backgroundColor: "#BBC553",
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderRadius: 10,
    alignItems: "center",
  },
  segmentedControlTitle: {
    color: "#3C4010",
    fontSize: 10,
  },
});
