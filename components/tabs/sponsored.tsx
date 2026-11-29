import { router } from "expo-router";
import React from "react";
import {
    ImageBackground,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const SponsoredCard = () => {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.sectionTitle}>Sponsored</Text>

      <View style={styles.card}>
        <ImageBackground
          source={require("@/assets/images/sponsored.png")}
          style={styles.image}
        >
          <View style={styles.overlay}>
            <Text style={styles.smallText}>UP TO</Text>
            <Text style={styles.bigText}>50% OFF</Text>
          </View>
        </ImageBackground>

        <TouchableOpacity
          style={styles.bottomRow}
          onPress={() => router.push("/(tabs)/trendingPage")}
        >
          <Text style={styles.bottomText}>up to 50% Off</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SponsoredCard;
const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    marginTop: 10,
    marginBottom: 5,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#fff",
    overflow: "hidden",
  },

  image: {
    height: 250,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    alignItems: "center",
  },

  smallText: {
    color: "#fff",
    fontSize: 14,
    letterSpacing: 1,
  },

  bigText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
  },

  bottomText: {
    fontSize: 13,
    color: "#333",
  },

  arrow: {
    fontSize: 18,
    color: "#999",
  },
});
