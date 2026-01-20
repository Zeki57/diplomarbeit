import icons from "@/constants/icons.js";
import { LinearGradient } from "expo-linear-gradient";
import { Tabs } from "expo-router";
import { Image, type ImageSourcePropType, View } from "react-native";

const TAB_BAR_GRADIENT_COLORS = [
  "rgba(32,32,32,0.9)", // leicht durchsichtig
  "rgba(20,20,20,0.9)",
  "rgba(20,20,20,0.9)",
  "rgba(32,32,32,0.9)",
] as const;
const TAB_BAR_GRADIENT_LOCATIONS = [0, 0.33, 0.65, 1] as const;

function TabIcon({
  source,
  focused,
}: {
  source: ImageSourcePropType;
  focused: boolean;
}) {
  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image
        source={source}
        style={[
          { width: 24, height: 24, tintColor: focused ? "#BBC553" : "white" },
        ]}
        resizeMode="contain"
      />
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#BBC553",
        tabBarInactiveTintColor: "white",
        tabBarStyle: {
          borderTopWidth: 0,
          position: "absolute", // ⬅️ liegt jetzt über dem Inhalt
          left: 0,
          right: 0,
          bottom: 0,
          height: 95,
          paddingTop: 15,
          paddingHorizontal: 15,
          backgroundColor: "transparent", // Gradient übernimmt
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          overflow: "hidden",
          elevation: 0,
          shadowColor: "transparent",
        },
        tabBarLabelStyle: {
          marginTop: 5,
          fontSize: 10,
        },
        tabBarItemStyle: {
          height: 95,
        },
        sceneStyle: { backgroundColor: "transparent" },
        tabBarBackground: () => (
          <LinearGradient
            colors={TAB_BAR_GRADIENT_COLORS}
            locations={TAB_BAR_GRADIENT_LOCATIONS}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={{ flex: 1 }}
          />
        ),
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabIcon source={icons.home} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="inventory"
        options={{
          title: "Bestand",
          tabBarIcon: ({ focused }) => (
            <TabIcon source={icons.inventory} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="sales"
        options={{
          title: "Verkauf",
          tabBarIcon: ({ focused }) => (
            <TabIcon source={icons.sales} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="tasks"
        options={{
          title: "Aufgaben",
          tabBarIcon: ({ focused }) => (
            <TabIcon source={icons.task} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: "Mehr",
          tabBarIcon: ({ focused }) => (
            <TabIcon source={icons.more} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
