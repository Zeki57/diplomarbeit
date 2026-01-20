import CARS_DATA from "@/data/Cars";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function ItemCard({
  car,
  onPress,
}: {
  car: (typeof CARS_DATA)[0];
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.carCard}
    >
      <Image
        source={{ uri: car.image }}
        style={styles.carImage}
        resizeMode="cover"
      />

      <View style={styles.carInfoRow}>
        <View style={styles.carInfo}>
          <Text style={styles.carModel}>{car.model}</Text>
          <Text style={styles.carDetails}>
            {car.year}, {car.mileage.toLocaleString("de-DE")} km, {car.fuel},
            {car.transmission}
          </Text>
        </View>

        <Text style={styles.carPrice}>
          {car.price.toLocaleString("de-DE")} €
        </Text>
      </View>
    </TouchableOpacity>
  );
}
export default function inventory() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredCars = CARS_DATA.filter(
    (car) =>
      car.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.id.includes(searchQuery)
  );

  return (
    <SafeAreaView
      style={{ height: "100%", paddingHorizontal: 20 }}
      edges={["top", "bottom"]}
    >
      <Text style={styles.headerTitle}>Bestand</Text>
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="VIN, Fahrzeugname eingeben"
          placeholderTextColor="#9BA1A6"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      <FlatList
        data={filteredCars}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{
          gap: 15,
          marginBottom: 25,
        }}
        renderItem={({ item }) => (
          <ItemCard
            car={item}
            onPress={() =>
              router.push({
                pathname: "/(pages)/carDetails",
                params: { ...item },
              })
            }
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    marginVertical: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 12,
  },
  searchIcon: {
    fontSize: 18,
  },
  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
  },
  carCard: {
    flex: 1,
    borderRadius: 10,
    backgroundColor: "#1A1A1A",
    overflow: "hidden",
  },
  carImage: {
    width: "100%",
    height: 120,
  },
  carInfoRow: {
    gap: 6,
    padding: 12,
  },
  carInfo: {
    flex: 1,
  },
  carModel: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 4,
  },
  carDetails: {
    color: "#9BA1A6",
    fontSize: 10,
  },
  carPrice: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
});
