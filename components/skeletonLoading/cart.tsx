import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const  SkletonOrdersScreen =()=> {
  const orders = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  const renderItem = ({ item }: { item: number }) => {
    return (
      <View style={styles.card}>
        <Text style={[styles.orderId, styles.skeleton]}></Text>

        <View style={styles.row}>
          <Text
            style={[styles.label, styles.skeleton, { width: "40%" }]}
          ></Text>
          <Text
            style={[styles.value, styles.skeleton, { width: "30%" }]}
          ></Text>
        </View>

        <View style={styles.row}>
          <Text
            style={[styles.label, styles.skeleton, { width: "35%" }]}
          ></Text>
          <Text
            style={[styles.value, styles.skeleton, { width: "25%" }]}
          ></Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={[styles.heading, styles.skeleton, { width: "50%" }]}></Text>

      <FlatList
        data={orders}
        keyExtractor={(item, index) => `${item}-${index}`}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </SafeAreaView>
  );
}
export default SkletonOrdersScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 18,
    color: "#111",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    elevation: 3,
  },

  orderId: {
    height: 16,
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  label: {
    height: 14,
  },

  value: {
    height: 14,
  },

  skeleton: {
    backgroundColor: "#e0e0e0",
    borderRadius: 6,
    color: "transparent",
  },
});
