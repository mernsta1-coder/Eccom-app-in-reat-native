import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { usePathname, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState("");
  const [token, setToken] = useState("");
  const [myRole, setmyRole] = useState("");
  const [disabled, setDisabled] = useState(false);
  const loadToken = async () => {
    try {
      const storedToken = await AsyncStorage.getItem("userToken");
      setToken(storedToken ?? "");
      setTimeout(() => {
        console.log("token", token);
      }, 3000);
    } catch (error) {
      console.error("Error reading token from storage:", error);
    }
  };
  useEffect(() => {
    loadToken();
  }, []);

  return (
    <>
      <View style={styles.innerContainer}>
        <TouchableOpacity
          onPress={() => router.push("/auth/login")}
          style={styles.buttonLeft}
          disabled={true}
        >
          <MaterialIcons name="subject" size={40} style={styles.icon} />
        </TouchableOpacity>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image source={require("@/assets/images/mylogo.png")} />
          <Text style={styles.text}>Stylish</Text>
        </View>
        {token !== "" ? (
          <TouchableOpacity
            onPress={() => {
              if (disabled) {
                return;
              }
              setDisabled(true);
              setTimeout(() => {
                setDisabled(false);
              }, 1000);
              router.push("/auth/profile");
            }}
            disabled={disabled}
          >
            <Image
              source={require("@/assets/images/profile.jpg")}
              style={styles.profile}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => router.push("/auth/login")}
            style={styles.button}
          >
            <Text style={styles.icon}>Login</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.secondContainer}>
        <TextInput
          style={styles.input}
          placeholder="Search any Product.."
          value={search}
          onFocus={() => router.push("/clothPages/searchPage")}
        />
        <MaterialIcons
          name="search"
          size={25}
          color="#BBBBBB"
          style={styles.search}
        />
        <MaterialIcons
          name="mic"
          size={25}
          color="#BBBBBB"
          style={styles.mic}
        />
      </View>
    </>
  );
};

export default Navbar;

const styles = StyleSheet.create({
  buttonLeft: {
    opacity: 0,
  },
  button: {
    marginRight: 15,
    backgroundColor: "blue",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
  },
  thirdContainer: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "flex-end",
    marginRight: 20,
    marginBottom: 8,
  },
  filter: {
    flexDirection: "row",
    marginLeft: 10,
    backgroundColor: "white",
    paddingStart: 10,
    borderRadius: 5,
  },
  filterText: {},
  sort: {
    flexDirection: "row",
    backgroundColor: "white",
    paddingStart: 10,
    paddingEnd: 5,
    borderRadius: 5,
  },
  sortText: {},
  mic: {
    position: "absolute",
    right: 15,
    top: 7,
  },
  search: {
    position: "absolute",
    left: 20,
    top: 7,
  },
  input: {
    marginHorizontal: 10,
    backgroundColor: "white",
    borderRadius: 6,
    paddingLeft: 38,
  },
  secondContainer: {
    marginTop: 15,
  },
  text: {
    marginLeft: 8,
    fontSize: 18,
    fontFamily: "LibreCaslonText_700Bold",
    color: "#4392F9",
  },
  innerContainer: {
    marginTop: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 50,
  },
  profile: {
    height: 45,
    width: 45,
    borderRadius: 50,
    marginRight: 20,
  },
  icon: {
    color: "white",
  },
});
