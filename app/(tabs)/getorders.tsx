import ProductsList from "@/components/pagination/order";
import { apiUrl } from "@/constants/api";
import SkletonOrdersScreen from "@/components/skeletonLoading/cart";
import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
type items = {
  product_id: number;
  price: number;
  quantity: number;
  size: string;
};
type OrderType = {
  id: string;
  paymentStatus: string;
  totalAmount: number;
  items: items[];
};

export default function OrdersScreen() {
  const [orders, setOrders] = useState<OrderType[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [myLoading, setMyLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [isIntialLoad, setisIntiaLoad] = useState(true);
  const [firstId, setfirstId] = useState("");
  const [showmore, setShowMore] = useState(true);
  const getOrders = async () => {
    if (isIntialLoad) {
      setMyLoading(true);
    }

    try {
      const token = await AsyncStorage.getItem("userToken");
      if (!token) {
        Toast.show({
          type: "error",
          text1: "Login again",
        });
        return;
      }

      const res = await axios.get(
        apiUrl(`/get-order?limit=5&offset=${offset}`),

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log("err", res.data);
      if (res.data.length == 0) {
        setShowMore(false);
      }
      res.data.map((item: any) => {
        if (item.id === firstId) {
          setShowMore(false);
        }
      });
      if (offset == 0) {
        setOrders(res.data);
      } else {
        setOrders((prev) => [...prev, ...res.data]);
      }
    } catch (error) {
      console.log("Order Error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
      setMyLoading(false);
      setisIntiaLoad(false);
    }
  };
  const getOrderId = async () => {
    try {
      const token = await AsyncStorage.getItem("userToken");

      const res = await axios.get(
        apiUrl("/get-orderId"),

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log("err", res.data[0].id);
      setfirstId(res.data[0].id);
    } catch (error) {
      console.log("Order Error:", error);
    }
  };
  useEffect(() => {
    getOrders();
  }, [offset]);
  useEffect(() => {
    getOrderId();
  }, []);
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>My Orders</Text>
      {myLoading ? (
        isIntialLoad ? (
          <SkletonOrdersScreen />
        ) : null
      ) : (
        <ProductsList orders={orders} />
      )}
      {showmore && (
        <TouchableOpacity
          onPress={() => setOffset(offset + 5)}
          style={styles.showmore}
        >
          <Text>show more</Text>
          <MaterialIcons name="keyboard-arrow-down" size={30} />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  showmore: {
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    bottom: 10,
    alignSelf: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 18,
    color: "#111",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    elevation: 3,
  },

  orderId: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
    color: "#111",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  label: {
    color: "#666",
    fontSize: 14,
  },

  value: {
    color: "#111",
    fontWeight: "600",
    fontSize: 14,
  },

  success: {
    color: "green",
  },

  pending: {
    color: "orange",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
    color: "#666",
    fontSize: 16,
  },
});
