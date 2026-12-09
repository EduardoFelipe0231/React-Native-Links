import { Text, TouchableOpacity, View } from "react-native";

import { colors } from "@/styles/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { styles } from "./styles";

type Props = {
  name: string;
  url: string;
  onDetails: () => void;
};

export function Link({ name, url, onDetails }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>

        <Text style={styles.url} numberOfLines={1}>
          {url}
        </Text>
      </View>

      <TouchableOpacity>
        <MaterialIcons name="share" color={colors.gray[400]} size={17} />
      </TouchableOpacity>

      <TouchableOpacity onPress={onDetails}>
        <MaterialIcons name="more-horiz" color={colors.gray[400]} size={17} />
      </TouchableOpacity>
    </View>
  );
}
