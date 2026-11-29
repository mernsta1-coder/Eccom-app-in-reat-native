import { role } from "@/app/services/auth/token";
import { apiUrl } from "@/constants/api";
import { styles } from "@/app/styles/singleCloth";
import HomeProducts from "@/components/tabs/card";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import Toast from "react-native-toast-message";

import { fetchData, handleAdd } from "../services/auth/singleCloth";
import { Producttype } from "../types/singleCloth";
const { width } = Dimensions.get("window");

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const [products, setProducts] = useState<Producttype | null>(null);
  const router = useRouter();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [category, setCategory] = useState("");
  const [disabled, setDisabled] = useState(false);
  const [myDisabled, setMyDisabled] = useState(false);
  const sizes = products?.sizes;
  const handleAddPress = () => {
    handleAdd({ myDisabled, setMyDisabled, selectedSize, id, router });
  };

  useEffect(() => {
    fetchData({ setCategory, setProducts, id });
    role({ setDisabled });
  }, [id]);
  useEffect(() => {
    if (!category) return;
    const data = async () => {
      try {
        const res = await axios.get(
          apiUrl(`/get-all-products?category=${category}`),
        );
        console.log("categoryDta", res.data);
      } catch (err) {
        console.log(err);
      }
    };
    data();
  }, [category]);
  if (!products) {
    return <Text style={styles.loading}>Loading...</Text>;
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ flex: 1, backgroundColor: "#fdfdfd" }}>
        <View style={styles.text1}>
          <TouchableOpacity onPress={() => router.back()}>
            <MaterialIcons
              name="keyboard-arrow-left"
              size={30}
              style={styles.icom}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push("/(tabs)/getCart")}
            disabled={disabled}
          >
            <MaterialIcons
              name="shopping-cart"
              size={30}
              style={{ opacity: disabled ? 0 : 1 }}
            />
          </TouchableOpacity>
        </View>
        <ScrollView>
          <FlatList
            data={products?.image_url}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, index) => index.toString()}
            onScroll={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveIndex(index);
            }}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={styles.image} />
            )}
          />
          <View style={styles.dotsContainer}>
            {products?.image_url.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, activeIndex === i && styles.activeDot]}
              />
            ))}
          </View>
          <Text style={styles.sizeText}>Size: {selectedSize || "Select"}</Text>
          <View style={styles.sizeContainer}>
            {sizes?.map((item) => (
              <TouchableOpacity
                key={item.size}
                onPress={() => setSelectedSize(item.size)}
                style={[
                  styles.sizeBox,
                  selectedSize === item.size && styles.activeSize,
                ]}
              >
                <Text
                  style={[
                    styles.sizeTextBtn,
                    selectedSize === item.size && { color: "#fff" },
                  ]}
                >
                  {item.size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.title}>{products?.name}</Text>
          <Text style={styles.price}>₹{products?.price}</Text>
          <Text style={styles.section}>Product Details</Text>
          <Text style={styles.details}>{products?.product_details}</Text>
          {disabled ? null : (
            <View style={styles.bottom}>
              <TouchableOpacity
                style={styles.wrapper}
                activeOpacity={0.8}
                onPress={handleAddPress}
                disabled={myDisabled}
              >
                <View
                  style={[styles.iconContainer, { backgroundColor: "#2563eb" }]}
                >
                  <View style={styles.innerShadow} />
                  <MaterialIcons name="shopping-cart" size={20} color="#fff" />
                </View>
                <View
                  style={[styles.textContainer, { backgroundColor: "#2563eb" }]}
                >
                  <View style={styles.innerShadow} />
                  <Text style={styles.text}>Add to cart</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.wrapper, { marginLeft: 10 }]}
                activeOpacity={0.8}
                onPress={async () => {
                  const token = await AsyncStorage.getItem("userToken");
                  if (!token) {
                    Toast.show({
                      type: "error",
                      text1: "Login First",
                    });
                    return;
                  }
                  router.replace({
                    pathname: "/cart/buyNow",
                    params: { id: id },
                  });
                }}
              >
                <View
                  style={[styles.iconContainer, { backgroundColor: "#2ecc71" }]}
                >
                  <View style={styles.innerShadow} />
                  <MaterialIcons name="touch-app" size={20} color="#fff" />
                </View>
                <View
                  style={[styles.textContainer, { backgroundColor: "#2ecc71" }]}
                >
                  <Text style={styles.text}>Buy Now</Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
          <View style={styles.View1}>
            <Text style={styles.text2}>Delivery in</Text>
            <Text style={{ fontWeight: 600, marginLeft: 35, fontSize: 21 }}>
              Within 1 Hour
            </Text>
          </View>
          <View style={styles.actionWrapper}>
            <TouchableOpacity
              style={styles.similarBtn}
              onPress={() =>
                router.replace({
                  pathname: "/(tabs)/trendingPage",
                  params: { category: category },
                })
              }
            >
              <MaterialIcons name="visibility" size={18} color="#333" />
              <Text style={styles.similarText}>View Similar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.compareBtn}>
              <MaterialIcons name="compare" size={18} color="#333" />
              <Text style={styles.compareText}>Add to Compare</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.text3}>Similar To</Text>
          <View style={styles.text4}>
            <Text style={styles.text5}>{products ? 1 : 0} + items</Text>
            <View style={styles.filter}>
              <TouchableOpacity style={styles.sort}>
                <Text style={styles.filterText}>Sort</Text>
                <MaterialIcons name="swap-vert" size={20} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.sort}>
                <Text style={styles.filterText}>Filter</Text>
                <Svg width={30} height={20} viewBox="0 0 24 24">
                  <Path
                    d="M3 5h18l-7 8H10L3 5z"
                    stroke="black"
                    strokeWidth={2}
                    fill="none"
                  />
                  <Path d="M10 13v6l4 2v-8h-4z" fill="black" />
                </Svg>
              </TouchableOpacity>
            </View>
          </View>
          <HomeProducts category="" />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
