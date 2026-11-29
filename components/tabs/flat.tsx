import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const SpecialOfferCard = () => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <Image
          source={require("@/assets/images/offers.png")}
          style={styles.offerIcon}
        />

        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: "row" }}>
            <Text style={styles.title}>Special Offers </Text>
            <Text
              style={{
                fontSize: 10,
                borderWidth: 1,
                borderRadius: 50,
                height: 20,
                width: 20,
                paddingStart: 3,
                paddingTop: 1,
                borderColor: "gray",
              }}
            >
              😱
            </Text>
          </View>
          <Text style={styles.subtitle}>
            We make sure you get the offer you need at best prices
          </Text>
        </View>
      </View>

      <View style={styles.banner}>
        <View style={styles.yellowStrip} />

        <View style={styles.sprinkleContainer}>
          {Array.from({ length: 40 }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  top: Math.random() * 100,
                  left: Math.random() * 60,
                },
              ]}
            />
          ))}
        </View>

        <Image
          source={require("@/assets/images/heels.png")}
          style={styles.shoeImage}
        />

        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>Flat and Heels</Text>
          <Text style={styles.bannerSubtitle}>
            Stand a chance to get rewarded
          </Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Visit now →</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SpecialOfferCard;
const styles = StyleSheet.create({
  wrapper: {
    padding: 16,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 10,
  },
  offerIcon: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  subtitle: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },

  banner: {
    flexDirection: "row",
    backgroundColor: "#F5F5F5",
    marginTop: 16,
    borderRadius: 12,
    overflow: "hidden",
    alignItems: "center",
    paddingVertical: 10,
    position: "relative",
  },

  yellowStrip: {
    width: 6,
    height: "100%",
    backgroundColor: "#F2C94C",
  },

  sprinkleContainer: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 80,
  },

  dot: {
    width: 3,
    height: 3,
    backgroundColor: "#F2C94C",
    position: "absolute",
    borderRadius: 2,
    opacity: 0.8,
  },

  shoeImage: {
    width: 110,
    height: 110,
    resizeMode: "contain",
    marginLeft: 10,
    zIndex: 2,
  },

  bannerContent: {
    flex: 1,
    paddingHorizontal: 10,
    justifyContent: "center",
  },

  bannerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },

  bannerSubtitle: {
    fontSize: 12,
    color: "#666",
    marginVertical: 6,
  },

  button: {
    backgroundColor: "#FF4D6D",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
    alignSelf: "flex-end",
    marginRight:10
  },

  buttonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
  },
});
