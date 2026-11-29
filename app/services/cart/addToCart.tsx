import AsyncStorage from "@react-native-async-storage/async-storage";
import { apiUrl } from "@/constants/api";
import axios from "axios";

export const handleAdd = async (product_id: number, size: string) => {
    console.log("product ", product_id, size);
    try {
      const token = await AsyncStorage.getItem("userToken");
      const res = await axios.post(
        apiUrl("/cart/add"),
        {
          product_id: product_id,
          size: size,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
    } catch (err) {}
  };