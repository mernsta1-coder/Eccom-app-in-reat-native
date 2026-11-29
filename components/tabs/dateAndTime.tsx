import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const DealCard = () => {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState("");

  const getTimeRemaining = () => {
    const now = new Date();

    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);

    const diff = midnight.getTime() - now.getTime();

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <Text style={styles.title}>Deal of the Day</Text>

        <View style={styles.timerRow}>
          <Ionicons name="time" size={14} color="#fff" />
          <Text style={styles.timerText}> {timeLeft} remaining</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/(tabs)/trendingPage")}
      >
        <Text style={styles.buttonText}>View all →</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DealCard;
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#4A90E2",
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
