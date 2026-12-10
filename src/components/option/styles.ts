import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },
  primaryTitle: {
    color: colors.green[300],
    fontSize: 15,
    fontWeight: "600",
  },
  secondaryTitle: {
    color: colors.gray[400],
    fontSize: 15,
  },
});
