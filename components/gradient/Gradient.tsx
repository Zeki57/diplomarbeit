import { LinearGradient } from "expo-linear-gradient";
import { ReactNode } from "react";

type GradientProps = {
  childern: ReactNode;
};
export default function Gradient({ childern }: GradientProps) {
  return (
    <LinearGradient
      colors={["#151515", "rgba(67,67,67,0.44)"]} // wie dein Figma-Gradient
      start={{ x: 0, y: 0 }} // links oben
      end={{ x: 1, y: 1 }} // rechts unten
    >
      {childern}
    </LinearGradient>
  );
}
