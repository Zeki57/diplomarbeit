import { AntDesign } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Image_URL =
  "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400";
export default function BuyerCarPreview({
  title,
  vinNumber,
  price,
}: {
  title: string;
  vinNumber: string;
  price: string;
}) {
  return (
    <View style={styles.container}>
      <TouchableOpacity>
        <Image
          source={{ uri: Image_URL }}
          style={styles.image}
          resizeMode="cover"
        />
      </TouchableOpacity>

      <View style={styles.infoRow}>
        <Text style={styles.carTitle}>{title}</Text>

        <View style={styles.bottomInfoRow}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Text style={styles.vinNumber}>VIN: {vinNumber}</Text>
            <TouchableOpacity>
              <AntDesign name="copy" size={13} color="white" />
            </TouchableOpacity>
          </View>

          <Text style={styles.price}>{price}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1A1A1A",
    flex: 1,
    borderRadius: 10,
  },
  image: {
    width: "100%",
    height: 180,
    borderTopEndRadius: 10,
    borderTopStartRadius: 10,
  },
  infoRow: {
    padding: 17,
  },
  carTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "white",
    marginBottom: 10,
  },
  vinNumber: {
    fontSize: 12,
    fontWeight: "300",
    color: "white",
  },
  bottomInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 15,
    fontWeight: "900",
    color: "white",
  },
});
