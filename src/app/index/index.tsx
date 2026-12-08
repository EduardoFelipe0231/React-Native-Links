import { Image, TouchableOpacity, View } from "react-native";
import { styles } from "./style";

import { MaterialIcons } from "@expo/vector-icons";

import { colors } from "@/styles/colors";

import { Category } from "@/components/category";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require("@/assets/logo.png")} style={styles.logo} />
        <TouchableOpacity>
          <MaterialIcons name="add" size={32} color={colors.green[300]} />
        </TouchableOpacity>
      </View>

      <View style={styles.itens}>
        <Category name="Projeto" icon="code" isSelected />
        <Category name="Site" icon="language" isSelected={false} />
        <Category name="Video" icon="movie" isSelected={false} />
        <Category name="Imagens" icon="image" isSelected={false} />
        <Category name="Imagens" icon="image" isSelected={false} />
      </View>
    </View>
  );
}
