import { styles } from "@/app/styles/getCart";
import { API_BASE_URL } from "@/constants/api";
import CartCard from "@/components/cart/cartRow";
import SkletonOrdersScreen from "@/components/skeletonLoading/cart";
import {
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { myButton } from "../services/auth/token";
import { cart } from "../types/cart";

const API = API_BASE_URL;

const GetCart = () => {
  const router = useRouter();

  const [cart, setCart] = useState<cart[]>([]);
  const [data, setdata] = useState<any>({});
  const [disabled, setDisabled] = useState(false);
  const [mydisabled, setMydisabled] = useState(false);
  const [loading, setloading] = useState(false);

  const total = useMemo(() => {
    return cart.reduce((sum, item) => {
      return sum + Number(item.price) * Number(item.quantity);
    }, 0);
  }, [cart]);

  const fetchCart = async () => {
    setloading(true);

    try {
      const token = await AsyncStorage.getItem("userToken");

      const res = await axios.get(`${API}/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCart(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setloading(false);
    }
  };

  const fetchUserData = async () => {
    try {
      const token = await AsyncStorage.getItem("userToken");

      const res = await axios.get(`${API}/bank-address`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setdata(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCart();
    fetchUserData();
  }, []);

  const handleAdd = useCallback(async (product_id: number, size: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product_id === product_id && item.size === size
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );

    try {
      const token = await AsyncStorage.getItem("userToken");

      await axios.post(
        `${API}/cart/add`,
        {
          product_id,
          size,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
    } catch (err) {
      fetchCart();
    }
  }, []);

  const handleDecrease = useCallback(
    async (product_id: number, size: string) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.product_id === product_id && item.size === size
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );

      try {
        const token = await AsyncStorage.getItem("userToken");

        await axios.post(
          `${API}/cart/decrease`,
          {
            product_id,
            size,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      } catch (err) {
        fetchCart();
      }
    },
    [],
  );

  const handleStripeCheckout = async () => {
    myButton({ disabled, setDisabled });

    try {
      const token = await AsyncStorage.getItem("userToken");

      const res = await axios.post(
        `${API}/create-checkout-session`,
        {
          type: "cart",
          items: cart.map((item) => ({
            name: item.product_name,
            price: item.price,
            quantity: item.quantity,
          })),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.data.url) {
        router.push({
          pathname: "/cart/makePayment",
          params: { url: res.data.url },
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleCircle = () => {
    myButton({
      disabled: mydisabled,
      setDisabled: setMydisabled,
    });

    router.push("/auth/profileAdd");
  };

  const renderItem = useCallback(
    ({ item }: { item: cart }) => (
      <CartCard item={item} onAdd={handleAdd} onMinus={handleDecrease} />
    ),
    [handleAdd, handleDecrease],
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.View4}>
        <TouchableOpacity onPress={() => router.push("/(tabs)/homePage")}>
          <MaterialIcons name="chevron-left" size={25} />
        </TouchableOpacity>

        <Text style={{ fontSize: 18, fontWeight: "bold" }}>Checkout</Text>

        <MaterialIcons name="chevron-left" size={25} style={{ opacity: 0 }} />
      </View>

      <View style={styles.View5}>
        <MaterialCommunityIcons name="map-marker-outline" size={25} />
        <Text style={{ fontWeight: "bold", fontSize: 18 }}>
          Delivery Address
        </Text>
      </View>

      <View style={styles.View6}>
        <View style={styles.View7}>
          <Text style={{ marginTop: 10 }}>Address:</Text>
          <Text style={{ marginTop: 5 }}>{data?.address?.address}</Text>
        </View>

        <View style={styles.View8}>
          <TouchableOpacity onPress={handleCircle} disabled={mydisabled}>
            <Ionicons name="add-circle-outline" size={30} />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.text2}>Shopping List</Text>

      {loading ? (
        <SkletonOrdersScreen />
      ) : cart.length > 0 ? (
        <FlatList
          data={cart}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          removeClippedSubviews
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
        />
      ) : (
        <Text style={styles.empty}>Nothing added to cart</Text>
      )}

      {cart.length > 0 && (
        <View style={styles.View9}>
          <Text style={{ marginLeft: 20, fontSize: 25 }}>Pay</Text>

          <TouchableOpacity
            style={styles.touch1}
            onPress={handleStripeCheckout}
            disabled={disabled}
          >
            <Text style={styles.text3}>₹ {total}</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

export default GetCart;
