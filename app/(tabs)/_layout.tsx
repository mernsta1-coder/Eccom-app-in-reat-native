import { Slot } from "expo-router";
import { View, StyleSheet } from "react-native";
import Common from "@/components/tabs/common";

export default function TabLayout() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Slot />
      </View>
      <Common />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    
  },
});