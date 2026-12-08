import { Text, View } from "react-native";
import { styles } from "./style";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello</Text>
      <Text style={styles.title}>world</Text>
    </View>
  );
}
