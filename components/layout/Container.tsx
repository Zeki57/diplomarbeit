import { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
  children: ReactNode;
};

export function Container({ children }: Props) {
  // const [refreshing, setRefreshing] = React.useState(false);

  // const onRefresh = React.useCallback(() => {
  //   setRefreshing(true);
  //   setTimeout(() => {
  //     setRefreshing(false);
  //   }, 1000);
  // }, []);

  return (
    <SafeAreaView
      style={{
        paddingHorizontal: 20,
        height: "100%",
      }}
      edges={["top", "bottom"]}
    >
      <ScrollView
        // contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        // refreshControl={
        //   <RefreshControl
        //     refreshing={refreshing}
        //     onRefresh={onRefresh}
        //     colors={["white"]}
        //     tintColor="#FFFFFF"
        //   />
        // }
      >
        <View style={{ flex: 1, gap: 20 }}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}
