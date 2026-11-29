import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
const NewArrivalsCard = () => {
  const router = useRouter();
  return (
    <View style={styles.card}>
      <Image
        source={require("@/assets/images/summerSale.png")}
        style={styles.banner}
      />

      <View style={styles.contentRow}>
        <View>
          <Text style={styles.title}>New Arrivals</Text>
          <Text style={styles.subtitle}>Summer’ 25 Collections</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/(tabs)/trendingPage")}
        >
          <Text style={styles.buttonText}>View all →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NewArrivalsCard;
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    margin: 16,

  },

  banner: {
    width: "100%",
    height: 150,
    resizeMode: "cover",
  },

  contentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
  },

  subtitle: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
  },

  button: {
    backgroundColor: "#FF4D6D",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },

  buttonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
  },
});
