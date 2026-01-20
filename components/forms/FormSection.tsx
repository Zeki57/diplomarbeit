// components/forms/FormSection.tsx
import type { BuyerFormValues } from "@/types/buyer";
import { StyleSheet, View } from "react-native";
import FormTextField from "./FormField";

// welche Felder es gibt + Label
const FIELDS: { key: keyof BuyerFormValues; placeholder: string }[] = [
  { key: "firstName", placeholder: "Vorname" },
  { key: "lastName", placeholder: "Nachname" },
  { key: "birthDate", placeholder: "Geburtsdatum" },
  { key: "zip", placeholder: "PLZ" },
  { key: "city", placeholder: "Ort" },
  { key: "country", placeholder: "Land" },
];

type Props = {
  values: BuyerFormValues;
  onChange: <K extends keyof BuyerFormValues>(field: K, value: string) => void;
};

export default function FormSection({ values, onChange }: Props) {
  return (
    <View style={styles.container}>
      {FIELDS.map((field) => (
        <FormTextField
          key={field.key}
          placeholder={field.placeholder}
          value={values[field.key] ?? ""}
          onChangeText={(text) => onChange(field.key, text)}
          // hier kannst du noch keyboardType, autoCapitalize etc. je nach Feld setzen
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
});
