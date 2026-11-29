import { styles } from "@/app/styles/buyNow";
import { apiUrl } from "@/constants/api";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  product_details: string;
  image_url: string[];
  sizes: { size: string; stock: number }[];
};

const ShoppingBagScreen = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [data, setData] = useState<Product | null>(null);
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [disabled, setdisabled] = useState(false);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        apiUrl(`/get-single-product/${id}`),
      );
      setData(res.data);
    } catch (err) {
      console.log("err", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  if (!data) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const sizeData =
    data.sizes?.map((item) => ({
      label: item.size,
      value: item.size,
    })) || [];

  const totalPrice = data.price * qty;

  const handlePress = async () => {
    if (disabled) {
      return;
    }
    setdisabled(true);
    setTimeout(() => {
      setdisabled(false);
    }, 1500);
    try {
      const token = await AsyncStorage.getItem("userToken");

      if (!token) {
        Toast.show({
          type: "error",
          text1: "login First",
        });
        return;
      }

      if (!selectedSize) {
        Toast.show({
          type: "error",
          text1: "Select Size first",
        });
        return;
      }

      const res = await axios.post(
        apiUrl("/create-checkout-session"),
        {
          type: "single",
          product: {
            id: data.id,
            name: data.name,
            price: data.price,
            quantity: qty,
            size: selectedSize,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const url = res.data.url;

      
      if (url) {
        router.push({
          pathname: "/cart/makePayment",
          params: { url },
        });
      }
    } catch (err) {
      console.log("Stripe single error", err);
      Toast.show({
        type: "error",
        text1: "Payment failed",
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shopping Bag</Text>
        <Ionicons name="heart-outline" size={22} style={{ opacity: 0 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Image source={{ uri: data.image_url?.[0] }} style={styles.image} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.title}>{data.name}</Text>
            <Text style={styles.subtitle}>{data.category}</Text>

            <Text style={{ fontWeight: "700", marginTop: 4 }}>
              ₹ {data.price}
            </Text>

            <View style={styles.row}>
              <Text style={styles.label}>Size</Text>

              <View style={{ width: 55 }}>
                <Dropdown
                  data={sizeData}
                  labelField="label"
                  valueField="value"
                  placeholder="--"
                  value={selectedSize}
                  onChange={(item) => setSelectedSize(item.value)}
                  style={styles.dropdown}
                  placeholderStyle={{ fontSize: 12 }}
                  selectedTextStyle={{ fontSize: 12 }}
                />
              </View>

              <Text style={[styles.label, { marginLeft: 12 }]}>Qty</Text>

              <View style={styles.qtyBox}>
                <TouchableOpacity onPress={() => setQty(Math.max(1, qty - 1))}>
                  <Text style={styles.qtyBtn}>-</Text>
                </TouchableOpacity>

                <Text style={{ marginHorizontal: 8 }}>{qty}</Text>

                <TouchableOpacity onPress={() => setQty(qty + 1)}>
                  <Text style={styles.qtyBtn}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.delivery}>Delivery in 4-5 days</Text>
          </View>
        </View>

        <View style={styles.sectionColumn}>
          <Text style={styles.sectionTitle}>Product Details</Text>
          <Text style={{ marginTop: 8, color: "gray" }}>
            {data.product_details}
          </Text>
        </View>

        <View style={styles.sectionColumn}>
          <Text style={styles.sectionTitle}>Order Payment Details</Text>

          <View style={styles.priceRow}>
            <Text>Order Amount</Text>
            <Text>₹ {totalPrice}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text>Delivery Fee</Text>
            <Text style={{ color: "green" }}>Free</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          <Text style={{ fontWeight: "bold" }}>₹ {totalPrice}</Text>
          <Text style={{ fontSize: 12, color: "gray" }}>
            Selected Size: {selectedSize || "None"}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handlePress}
          disabled={disabled}
        >
          <Text style={{ color: "white", fontWeight: "600" }}>
            Proceed to Payment
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ShoppingBagScreen;
