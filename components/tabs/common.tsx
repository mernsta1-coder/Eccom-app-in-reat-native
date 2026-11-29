import { JwtPayload } from "@/app/services/auth/token";
import { Ionicons } from "@expo/vector-icons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { usePathname, useRouter } from "expo-router";
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
const Common = () => {
  const pathname = usePathname();
  console.log("pathname", pathname);
  const router = useRouter();
  const [disabled, setDisabled] = useState(false);
  const role = async () => {
    const decoded = await AsyncStorage.getItem("userToken");
    if (!decoded) {
      return;
    }
    const result = jwtDecode<JwtPayload>(decoded);
    console.log("docoded", result);
    if (result.role == "admin") {
      setDisabled(true);
    }
  };
  useEffect(() => {
    role();
  }, []);
  return (
    <View style={styles.tabBar}>
      <TouchableOpacity
        onPress={() => {
          if (pathname === "/homePage") {
            return;
          } else {
            router.push("/homePage");
          }
        }}
      >
        <View style={styles.container}>
          <Ionicons
            name="home-outline"
            size={30}
            color={pathname == "/homePage" ? "red" : "black"}
          />
          <Text
            style={{
              color: pathname == "/homePage" ? "red" : "black",
            }}
          >
            Home
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          if (pathname === "/trendingPage") {
            return;
          } else {
            router.push("/trendingPage");
          }
        }}
      >
        <View style={styles.container}>
          <MaterialIcons
            name="favorite-outline"
            size={30}
            color={pathname == "/trendingPage" ? "red" : "black"}
          />
          <Text
            style={{
              color: pathname == "/trendingPage" ? "red" : "black",
            }}
          >
            Wishlist
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          if (pathname === "/getCart") {
            return;
          }
          router.push("/getCart");
        }}
      >
        <View
          style={[
            styles.cartcontainer,
            {
              backgroundColor: pathname === "/getCart" ? "red" : "white",
              opacity: disabled ? 0 : 1,
            },
          ]}
        >
          <Ionicons name="cart-outline" size={30} />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          if (pathname === "/clothPages/searchPage") {
            return;
          }
          router.push("/clothPages/searchPage");
        }}
      >
        <View style={styles.container}>
          <Ionicons
            name="search-outline"
            size={30}
            color={pathname == "/clothPages/searchPage" ? "red" : "black"}
          />
          <Text
            style={{
              color: pathname == "/clothPages/searchPage" ? "red" : "black",
            }}
          >
            Search
          </Text>
        </View>
      </TouchableOpacity>

      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => {
            if (pathname === "/getorders") {
              return;
            }
            router.push("/getorders");
          }}
        >
          <Ionicons name="settings-outline" size={30} style={{color:pathname === "/getorders"?"red":"black"}} />
          <Text style={{color:pathname === "/getorders"?"red":"black"}}>Setting</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Common;

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    borderTopWidth: 1,
    borderColor: "#E5E5E5",
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  text: {
    color: "red",
  },
  cartcontainer: {
    marginHorizontal: 10,
    backgroundColor: "#ffffff",
    borderRadius: 30,
    height: 50,
    width: 50,
    justifyContent: "center",
    paddingHorizontal: 9,
    marginTop: -25
    
    ,
    shadowColor: "#000",
    shadowOpacity: 0.09,
  },
  container: {
    marginHorizontal: 12,
    alignItems: "center",
    justifyContent: "space-around",
  },
});
