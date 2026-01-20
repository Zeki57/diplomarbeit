// components/forms/FormTextField.tsx
import {
  Image,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";

type Props = TextInputProps & {
  placeholder: string;
  trailingIconUri?: string;
  style?: ViewStyle;
};

export default function FormTextField({
  placeholder,
  trailingIconUri,
  style,
  ...rest
}: Props) {
  return (
    <View style={[styles.container, style]}>
      <TextInput
        style={styles.input}
        placeholderTextColor="#B3B3B3"
        placeholder={placeholder}
        {...rest}
      />

      {trailingIconUri && (
        <>
          <View style={styles.divider} />
          <Image
            source={{ uri: trailingIconUri }}
            style={styles.trailingIcon}
            resizeMode="contain"
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1F1F1F",
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 13,
  },
  input: {
    flex: 1,
    color: "white",
    fontSize: 15,
  },
  divider: {
    width: 1,
    height: 20,
    marginHorizontal: 10,
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  trailingIcon: {
    width: 16,
    height: 16,
  },
});
