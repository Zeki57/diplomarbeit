// utils/parseLicenseText.ts
import type { BuyerFormValues } from "@/types/buyer";

export function parseLicenseText(raw: string): Partial<BuyerFormValues> {
  const text = raw.replace(/\r/g, "");
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const result: Partial<BuyerFormValues> = {};

  const findLineStartingWith = (prefix: string) =>
    lines.find((l) => l.startsWith(prefix));

  // 1. Nachname
  const lastNameLine = findLineStartingWith("1.");
  if (lastNameLine) {
    result.lastName = lastNameLine.replace(/^1\.\s*/, "").trim();
  }

  // 2. Vorname
  const firstNameLine = findLineStartingWith("2.");
  if (firstNameLine) {
    result.firstName = firstNameLine.replace(/^2\.\s*/, "").trim();
  }

  // 3. Geburtsdatum (+ evtl. Ort)
  const birthLine = findLineStartingWith("3.");
  if (birthLine) {
    const match = birthLine.match(/(\d{2}\.\d{2}\.\d{4})/);
    if (match) {
      result.birthDate = match[1];
    }

    // Nächste Zeile nach "3." ist oft der Geburtsort (WIEN)
    const birthIdx = lines.indexOf(birthLine);
    if (birthIdx !== -1 && birthIdx + 1 < lines.length) {
      const maybeCity = lines[birthIdx + 1];

      // Sehr einfache Heuristik: nur Großbuchstaben, keine Zahlen
      if (/^[A-ZÄÖÜß]+$/u.test(maybeCity.replace(/\s/g, ""))) {
        result.city = maybeCity;
      }
    }
  }

  // Falls wir kein Geburtsdatum über "3." gefunden haben → erste dd.mm.yyyy im Text nehmen
  if (!result.birthDate) {
    const birthMatch = text.match(/\b(\d{2}\.\d{2}\.\d{4})\b/);
    if (birthMatch) {
      result.birthDate = birthMatch[1];
    }
  }

  // Führerscheinnummer: Zeile, die nur aus Ziffern besteht (z.B. 12345678)
  const licenseNumberLine =
    lines.find((l) => /^5\./.test(l)) || lines.find((l) => /^\d{6,}$/.test(l));

  if (licenseNumberLine) {
    const num = licenseNumberLine.replace(/^5\.\s*/, "").trim();
    // nur setzen, wenn du so ein Feld in BuyerFormValues hast:
    // (wenn nicht, diesen Block einfach weglassen)
    // (result as any).licenseNumber = num;
  }

  // Land kannst du bei AT-Führerscheinen ruhig hart setzen
  if (!result.country) {
    result.country = "Österreich";
  }

  return result;
}
