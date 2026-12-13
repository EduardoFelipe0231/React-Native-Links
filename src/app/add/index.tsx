import { colors } from "@/styles/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";

import { Button } from "@/components/button";
import { Categories } from "@/components/categories";
import { Input } from "@/components/input";
import { router } from "expo-router";

export default function Add() {
  function goBack() {
    router.navigate("/home");
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={goBack}>
          <MaterialIcons name="arrow-back" size={32} color={colors.gray[100]} />
        </TouchableOpacity>

        <Text style={styles.title}>Novo</Text>
      </View>
      <Text style={styles.label}>Selecione uma categoria</Text>
      <Categories />

      <View style={styles.form}>
        <Input placeholder="Nome" />
        <Input placeholder="url" />
        <Button title="Adicionar" />
      </View>
    </View>
  );
}
