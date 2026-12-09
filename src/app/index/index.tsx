import { FlatList, Image, TouchableOpacity, View } from "react-native";
import { styles } from "./style";

import { MaterialIcons } from "@expo/vector-icons";

import { Categories } from "@/components/categories";
import { Link } from "@/components/link";
import { colors } from "@/styles/colors";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require("@/assets/logo.png")} style={styles.logo} />
        <TouchableOpacity>
          <MaterialIcons name="add" size={32} color={colors.green[300]} />
        </TouchableOpacity>
      </View>

      <Categories />

      <FlatList
        data={["1", "2", "3", "4"]}
        keyExtractor={(item) => item}
        renderItem={() => (
          <Link
            name="Youtube"
            url="https://youtube.com"
            onDetails={() => console.log("clicou.. e abriu!")}
          />
        )}
      />
    </View>
  );
}
