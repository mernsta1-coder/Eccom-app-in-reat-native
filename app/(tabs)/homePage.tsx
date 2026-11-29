import ImageCarousel from "@/components/tabs/ImageCarousel";
import { apiUrl } from "@/constants/api";
import HomeProducts from "@/components/tabs/card";
import Common from "@/components/tabs/common";
import DealCard from "@/components/tabs/dateAndTime";
import SpecialOfferCard from "@/components/tabs/flat";
import SponsoredCard from "@/components/tabs/sponsored";
import NewArrivalsCard from "@/components/tabs/summerSale";
import TrendingCard from "@/components/tabs/trending";

import axios from "axios";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../clothPages/navbar";
type Category = {
  category: string;
  image: string;
};
const { width } = Dimensions.get("window");
const homePage = () => {
  const router = useRouter();
  const [data, setdata] = useState<Category[]>([]);
  const disabled = useRef(false);
  const Data = [
    { image: require("@/assets/images/homepage1.jpg") },
    { image: require("@/assets/images/homepage1.jpg") },
    { image: require("@/assets/images/homepage1.jpg") },
  ];
  const fetchdata = async () => {
    console.log("fetchcloths");
    console.log("BEFORE AXIOS");
    try {
      const res = await axios.get(
        apiUrl("/get-all-category"),
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        },
      );
      console.log("After AXIOS");
      console.log("res", res.data);
      setdata(res.data);
    } catch (err) {
      console.log("errr", err);
    }
  };

  useEffect(() => {
    fetchdata();
  }, []);
  return (
    <>
      <SafeAreaView style={{ flex: 1 }}>
        <Navbar />
        <ScrollView style={{ flex: 1 }}>
          <View style={{ flexDirection: "row", marginLeft: 5 }}>
            <FlatList
              data={data}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    if (disabled.current) return;
                    disabled.current = true;
                    setTimeout(() => {
                      disabled.current = false;
                    }, 1500);
                    router.push({
                      pathname: "/(tabs)/trendingPage",
                      params: { category: item.category },
                    });
                  }}
                  disabled={disabled.current}
                >
                  <View style={styles.card}>
                    <Image source={{ uri: item.image }} style={styles.image} />
                    <Text style={styles.text}>{item.category}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
          <View>
            <ImageCarousel />
            <DealCard />
            <HomeProducts category="" />
            <SpecialOfferCard />
            <TrendingCard />
            <HomeProducts category="" />
            <NewArrivalsCard />
            <SponsoredCard />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default homePage;
const styles = StyleSheet.create({
  offImage: {
    borderRadius: 10,
    height: 180,
    width: "90%",
  },
  off: {
    height: 300,
    width: width - 30,
  },
  imagecard: {
    height: 250,
    width: "97%",
    backgroundColor: "red",
    alignContent: "center",
    marginHorizontal: "auto",
  },
  secondImage: {
    height: 200,
    width: "100%",
    borderRadius: 10,
    marginHorizontal: 10,
  },
  card: {
    margin: 5,
  },
  text: {
    textAlign: "center",
  },
  image: {
    height: 60,
    width: 60,
    borderRadius: 50,
  },
});
