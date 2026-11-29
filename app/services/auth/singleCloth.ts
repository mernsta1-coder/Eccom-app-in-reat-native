import { Add, Producttype } from "@/app/types/singleCloth";
import { apiUrl } from "@/constants/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useRouter } from "expo-router";
import Toast from "react-native-toast-message";
type props = {
  setCategory: React.Dispatch<React.SetStateAction<string>>;
  setProducts: React.Dispatch<React.SetStateAction<Producttype | null>>;
  id: string | string[];
};
export const fetchData = async ({ setCategory, setProducts, id }: props) => {
  try {
    const res = await axios.get(
      apiUrl(`/get-single-product/${id}`),
    );
    console.log("res,res", res.data.category);
    setCategory(res.data.category);
    setProducts(res.data);
  } catch (err) {
    console.log("err", err);
  }
};
export const handleAdd = async ({
  myDisabled,
  setMyDisabled,
  selectedSize,
  id,
  router
}: Add) => {
//   const router = useRouter();
  if (myDisabled) {
    return;
  }
  setMyDisabled(true);
  setTimeout(() => {
    setMyDisabled(false);
  }, 1500);
  console.log("product ", selectedSize);
  try {
    console.log("!selectedSize", !selectedSize);
    if (!selectedSize) {
      Toast.show({
        type: "error",
        text1: "please select the size",
      });
      return;
    }
    const token = await AsyncStorage.getItem("userToken");
    if (!token) {
      Toast.show({
        type: "error",
        text1: "Login First",
      });
      return;
    }
    const res = await axios.post(
      apiUrl("/cart/add"),
      {
        product_id: id,
        size: selectedSize,
        quantity: 1,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    console.log("res,res", res);
    if (res.status == 200) {
      Toast.show({
        text1: "Item added to Cart",
      });
    }
    setTimeout(() => {
      router.push("/(tabs)/getCart");
    });
  } catch (err) {
    console.log("err", err);
  }
};
