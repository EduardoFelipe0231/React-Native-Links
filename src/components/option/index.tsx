import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

import { colors } from "@/styles/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { styles } from "./styles";

// tipagem
type Props = TouchableOpacityProps & {
  name: string;
  icon: keyof typeof MaterialIcons.glyphMap; // ajuda sabe quais icons tem dentro do material.
  variant?: "primary" | "secondary"; // o " ? " é algo que se não tiver informado no componente não será problema.
};

export function Option({ name, icon, variant = "primary", ...rest }: Props) {
  return (
    <TouchableOpacity style={styles.container}>
      <MaterialIcons
        name={icon}
        size={16}
        color={variant === "primary" ? colors.green[300] : colors.gray[400]}
      />

      <Text
        style={
          variant === "primary" ? styles.primaryTitle : styles.secondaryTitle
        }
      >
        {name}
      </Text>
    </TouchableOpacity>
  );
}
