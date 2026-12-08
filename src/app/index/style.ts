import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },

  title: {
    color: colors.green[300],
    fontSize: 22,
  },

  header: {
    paddingHorizontal: 24,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    height: 32,
    width: 38,
  },

  itens: {
    flexDirection: "row",
    gap: 14,
    paddingHorizontal: 24,
    paddingTop: 35,
  },
});
