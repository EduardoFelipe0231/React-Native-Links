import {
  FlatList,
  Image,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { styles } from "./style";

import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";

import { Categories } from "@/components/categories";
import { Link } from "@/components/link";
import { Option } from "@/components/option";

import { colors } from "@/styles/colors";

export default function Index() {
  function goNew() {
    router.navigate("/add");
  }
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require("@/assets/logo.png")} style={styles.logo} />
        <TouchableOpacity onPress={goNew}>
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
        style={styles.links}
        contentContainerStyle={styles.linksContent}
        showsVerticalScrollIndicator={false}
      />

      <Modal transparent visible={false}>
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalCategory}>Curso</Text>
              <TouchableOpacity>
                <MaterialIcons
                  name="close"
                  size={17}
                  color={colors.gray[400]}
                ></MaterialIcons>
              </TouchableOpacity>
            </View>
            <Text style={styles.modalLinkName}>Rockeatseat</Text>
            <Text style={styles.modalUrl}>https://youtube.com</Text>

            <View style={styles.option}>
              <Option
                name="Excluir"
                icon="delete-outline"
                variant="secondary"
              />
              <Option name="Abrir" icon="language" />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
