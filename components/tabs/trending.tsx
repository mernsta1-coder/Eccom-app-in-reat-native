import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const TrendingCard = () => {
  const router = useRouter();
  

  const getLastSunday = () => {
    const today = new Date();
    const day = today.getDay();

    const diff = day === 0 ? 7 : day;
    const lastSunday = new Date();
    lastSunday.setDate(today.getDate() - diff);

    return lastSunday;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const lastDate = formatDate(getLastSunday());

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <Text style={styles.title}>Trending Products</Text>

        <View style={styles.timerRow}>
          <Ionicons name="calendar-outline" size={14} color="#fff" />
          <Text style={styles.timerText}> Last updated: {lastDate}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: "/(tabs)/trendingPage",
            params: { trending: "true" },
          })
        }
      >
        <Text style={styles.buttonText}>View all →</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TrendingCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FD6E87",
    padding: 16,
    borderRadius: 10,
    marginHorizontal: 10,
    marginTop: 20,
  },

  leftSection: {
    flex: 1,
  },

  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  timerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  timerText: {
    color: "#fff",
    fontSize: 12,
  },

  button: {
    borderWidth: 1,
    borderColor: "#fff",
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
