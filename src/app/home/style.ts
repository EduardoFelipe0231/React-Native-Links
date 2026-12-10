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
    gap: 20,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  links: {
    borderTopWidth: 1,
    borderTopColor: colors.gray[600],
  },
  linksContent: {
    gap: 20,
    padding: 10,
  },
  modal: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: colors.gray[900],
    borderTopWidth: 1,
    borderTopColor: colors.gray[800],
    padding: 25,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalHeader: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    marginBottom: 32,
    justifyContent: "space-between",
  },
  modalCategory: {
    fontWeight: 500,
    color: colors.gray[400],
  },
  modalLinkName: {
    fontSize: 16,
    color: colors.gray[200],
  },
  modalUrl: {
    fontSize: 14,
    color: colors.gray[400],
    borderRadius: 10,
    marginTop: 5,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: colors.gray[800],
    paddingVertical: 14,
  },
});
