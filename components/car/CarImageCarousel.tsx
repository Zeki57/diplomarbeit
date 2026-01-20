// components/car/CarImageCarousel.tsx
import { Image } from "expo-image";
import { useState } from "react";
import {
  FlatList,
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Props = {
  images: string[];
  arrival: string;
};

export default function CarImageCarousel({ images, arrival }: Props) {
  const [pageWidth, setPageWidth] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleLayout = (e: LayoutChangeEvent) => {
    const width = e.nativeEvent.layout.width;
    setPageWidth(width);
  };

  const handleMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!pageWidth) return;
    const offsetX = e.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / pageWidth);
    setActiveIndex(index);
  };

  return (
    <View onLayout={handleLayout}>
      {pageWidth && (
        <FlatList
          data={images}
          keyExtractor={(item, index) => `${item}-${index}`}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleMomentumEnd}
          renderItem={({ item }) => (
            <View style={[styles.page, { width: pageWidth }]}>
              <View style={styles.card}>
                <Image
                  source={{ uri: item }}
                  style={styles.image}
                  contentFit="cover"
                />
              </View>
            </View>
          )}
        />
      )}

      {/* Dots */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 15,
        }}
      >
        <Text style={styles.description}>{arrival}</Text>
        <View style={styles.dotsRow}>
          {images.map((_, index) => {
            const isActive = index === activeIndex;
            return (
              <View
                key={index}
                style={[styles.dot, isActive && styles.dotActive]}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    alignItems: "center",
  },
  card: {
    width: "100%",
    height: 170,
    borderRadius: 10,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  dotsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
  },
  dotActive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#BBC553",
  },
  description: {
    color: "#949494",
    fontSize: 10,
    fontWeight: "500",
  },
});
