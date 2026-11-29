import { usePathname, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const GettingStarted = () => {
  const router = useRouter();
  const [disabled, setDisabled] = useState(false);
  const pathname = usePathname();
  console.log("pathname", pathname);

  return (
    <View>
      <ImageBackground
        source={require("@/assets/images/index.jpg")}
        style={{ height: "100%" }}
      >
        <View style={styles.smallContainer}>
          <Text style={styles.bigText}>You want Authentic, here you go!</Text>
          <Text style={styles.smallText}>Find it here,buy it now</Text>
        </View>

        <View style={styles.bottomContainer}>
          <TouchableOpacity
            onPress={() => {
              if (disabled) {
                return;
              }
              setDisabled(true);
              setTimeout(() => {
                console.log("hi ");
                setDisabled(false);
              }, 1000);
              router.push("/(tabs)/homePage");
            }}
            style={styles.button}
            disabled={disabled}
          >
            <Text style={styles.buttonText}> Get Started</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
};

export default GettingStarted;

const styles = StyleSheet.create({
  bottomContainer: {
    position: "absolute",
    bottom: 30,
    width: "100%",
    paddingHorizontal: 20,
  },

  button: {
    backgroundColor: "#ff3b5c",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 40,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  smallContainer: {
    flex: 1,
    justifyContent: "center",
    textAlign: "center",
  },
  bigText: {
    paddingTop: 60,
    color: "white",
    fontWeight: 600,
    fontSize: 50,
    textAlign: "center",
  },
  smallText: {
    textAlign: "center",
    color: "white",
    fontSize: 15,
  },
});
