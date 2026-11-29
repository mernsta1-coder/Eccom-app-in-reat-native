import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function PaymentSuccess() {
  const router = useRouter();

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/845/845646.png",
          }}
          style={styles.icon}
        />

        <Text style={styles.text}>Payment done successfully.</Text>

        <Pressable
          style={styles.button}
          onPress={() => router.replace("/(tabs)/getorders")}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: 300,
    backgroundColor: "white",
    borderRadius: 16,
    padding: 25,
    alignItems: "center",
  },

  icon: {
    width: 70,
    height: 70,
    marginBottom: 15,
  },

  text: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#FF3B5C",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontWeight: "600",
  },
});
