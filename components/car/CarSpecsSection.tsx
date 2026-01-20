// import { AntDesign } from "@expo/vector-icons";
// import { FlatList, StyleSheet, Text, View } from "react-native";

// const carSpecs = [
//   { label: "Kilometerstand", value: "45,000 km", icon: "car" },
//   { label: "Getriebe", value: "Automatik", icon: "check" },
//   { label: "Erstzulassung", value: "12.12.2018", icon: "calendar" },
//   { label: "Kraftstof", value: "Diesel", icon: "key" },
//   { label: "Vorbesitzer", value: "5", icon: "profile" },
//   { label: "Leistung", value: "4", icon: "setting" },
// ];
// function CarSpecItem({
//   label,
//   value,
//   icon,
//   isLastRow,
// }: {
//   label: string;
//   value: string;
//   icon?: keyof typeof AntDesign.glyphMap;
//   isLastRow?: boolean;
// }) {
//   return (
//     <View
//       style={[styles.itemContainer, isLastRow && styles.itemContainerLastRow]}
//     >
//       <AntDesign name={icon} size={20} color="white" />
//       <View>
//         <Text style={styles.label}>{label}</Text>
//         <Text style={styles.value}>{value}</Text>
//       </View>
//     </View>
//   );
// }

// export default function CarSpecItemGrid() {
//   return (
//     <FlatList
//       data={carSpecs}
//       numColumns={2}
//       columnWrapperStyle={{ gap: 40 }}
//       keyExtractor={(item) => item.label}
//       renderItem={({ item, index }) => {
//         const isLastRow = index >= carSpecs.length - 2;

//         return (
//           <CarSpecItem
//             label={item.label}
//             value={item.value}
//             icon={item.icon}
//             isLastRow={isLastRow}
//           />
//         );
//       }}
//       showsVerticalScrollIndicator={false}
//     />
//   );
// }

// const styles = StyleSheet.create({
//   itemContainer: {
//     flexDirection: "row",
//     flex: 1,
//     marginBottom: 25,
//     gap: 15,
//   },
//   itemContainerLastRow: {
//     marginBottom: 0,
//   },
//   label: {
//     fontSize: 15,
//     fontWeight: "500",
//     color: "#949494",
//     marginBottom: 5,
//   },
//   value: {
//     fontSize: 15,
//     fontWeight: "600",
//     color: "white",
//   },
// });

// components/car/CarSpecsSection.tsx
import { AntDesign } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

const carSpecs = [
  { label: "Kilometerstand", value: "45.000 km", icon: "car" },
  { label: "Getriebe", value: "Automatik", icon: "check" },
  { label: "Erstzulassung", value: "12.12.2018", icon: "calendar" },
  { label: "Kraftstoff", value: "Diesel", icon: "key" },
  { label: "Vorbesitzer", value: "5", icon: "profile" },
  { label: "Leistung", value: "190 PS", icon: "setting" },
];

type IconName = keyof typeof AntDesign.glyphMap;

function CarSpecItem({
  label,
  value,
  icon,
  isLastRow,
}: {
  label: string;
  value: string;
  icon: IconName;
  isLastRow?: boolean;
}) {
  return (
    <View
      style={[styles.itemContainer, isLastRow && styles.itemContainerLastRow]}
    >
      <AntDesign name={icon} size={20} color="white" />
      <View>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

export default function CarSpecItemGrid() {
  return (
    <View style={styles.grid}>
      {carSpecs.map((item, index) => {
        const isLastRow = index >= carSpecs.length - 2; // letzte 2 Items

        return (
          <View key={item.label} style={styles.gridItem}>
            <CarSpecItem
              label={item.label}
              value={item.value}
              icon={item.icon as IconName}
              isLastRow={isLastRow}
            />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridItem: {
    width: "48%", // 2 Spalten
  },
  itemContainer: {
    flexDirection: "row",
    marginBottom: 25,
    gap: 15,
  },
  itemContainerLastRow: {
    marginBottom: 0,
  },
  label: {
    fontSize: 15,
    fontWeight: "500",
    color: "#949494",
    marginBottom: 5,
  },
  value: {
    fontSize: 15,
    fontWeight: "600",
    color: "white",
  },
});
