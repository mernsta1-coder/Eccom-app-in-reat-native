import SkletonTrendingPage from "@/components/skeletonLoading/trending";
import { apiUrl } from "@/constants/api";
import { MaterialIcons } from "@expo/vector-icons";
import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../clothPages/navbar";
import { styles } from "../styles/trending";

type Product = {
  id: number;
  name: string;
  product_details: string;
  price: number;
  image_url: string;
};
const TrendingPage = () => {
  const router = useRouter();
  const { category } = useLocalSearchParams();
  const { trending } = useLocalSearchParams();
  const disabled = useRef(false);
  const [offset, setOffset] = useState(0);
  const [is_trending, setis_trending] = useState(false);
  const [is_category, setis_category] = useState("");
  const [isIntialLoad, setIsIntialLoad] = useState(true);
  useEffect(() => {
    if (trending) {
      setis_trending(true);
    } else {
      setis_trending(false);
    }
  }, []);
  useEffect(() => {
    console.log("category === undefined", typeof category === "string");
    if (category === "undefined") {
      setis_category("");
    } else {
      if (typeof category === "string") {
        setis_category(category);
      }
    }
  }, []);

  const [products, setproducts] = useState<Product[]>([]);
  const [loading, setloading] = useState(false);
  const leftColumn = products.filter((_, index) => index % 2 === 0);
  const rightColumn = products.filter((_, index) => index % 2 !== 0);
  const [lastId, setLastId] = useState("");
  const [showMore, setShowMore] = useState(true);
  const fetchProductsId = async () => {
    console.log("iscategory", is_category);
    try {
      const res = await axios.get(
        apiUrl(`/get-all-productsId?trending=${is_trending}&category=${is_category}&offset=${offset}`),
      );
      console.log("res.data", res.data[0].id);
      setLastId(res.data[0].id);
    } catch (err) {
      console.log("err", err);
    }
  };

  const fetchProducts = async () => {
    console.log("lastId", lastId);
    if (isIntialLoad) {
      setloading(true);
    }
    try {
      const res = await axios.get(
        apiUrl(`/get-all-products?trending=${is_trending}&category=${is_category}&offset=${offset}`),
      );
      console.log("res.data.id", res.data[0].id);
      console.log("lastId", lastId);
      console.log(res.data.id == lastId);
      res.data.map((item: any) => {
        console.log("item.id", item.id == lastId);
        if (item.id == lastId) {
          setShowMore(false);
        }
      });
      if (offset == 0) {
        setproducts(res.data);
      } else {
        setproducts((prev) => [...products, ...res.data]);
      }
    } catch (err) {
      console.log("err", err);
    } finally {
      setloading(false);
      setIsIntialLoad(false);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, [is_category, is_trending, offset,lastId]);
  useEffect(() => {
    fetchProductsId();
  }, [is_category]);
  const renderItem = (item: Product, index: number, column: string) => {
    const isBig =
      (column === "left" && index % 2 === 1) ||
      (column === "right" && index % 2 === 0);

    return (
      <TouchableOpacity
        onPress={() => {
          if (disabled.current) return;
          disabled.current = true;
          setTimeout(() => {
            disabled.current = false;
          }, 1500);
          router.push({
            pathname: "/clothPages/singleCloth",
            params: { id: item.id },
          });
        }}
        disabled={disabled.current}
      >
        <View style={[styles.card, { height: isBig ? 260 : 210 }]}>
          <Image
            source={{ uri: item.image_url[0] }}
            style={[styles.image, { height: isBig ? 170 : 120 }]}
          />
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.desc} numberOfLines={2}>
            {item.product_details}
          </Text>
          <Text style={styles.price}>₹{item.price}</Text>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ flex: 1 }}>
          <Navbar />
          <ScrollView>
            {loading ? (
              <SkletonTrendingPage />
            ) : products.length === 0 ? (
              <Text style={styles.noData}>No products found 😕</Text>
            ) : (
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <FlatList
                  data={leftColumn}
                  renderItem={({ item, index }) =>
                    renderItem(item, index, "left")
                  }
                  keyExtractor={(item) => item.id.toString()}
                  style={styles.newList}
                  scrollEnabled={false}
                />
                <FlatList
                  data={rightColumn}
                  renderItem={({ item, index }) =>
                    renderItem(item, index, "right")
                  }
                  keyExtractor={(item) => item.id.toString()}
                  style={styles.newList}
                  scrollEnabled={false}
                />
              </View>
            )}
          </ScrollView>
        </View>
        {showMore && (
          <TouchableOpacity
            onPress={() => setOffset(offset + 4)}
            style={styles.showmore}
          >
            <Text style={styles.show}>Show More</Text>
            <MaterialIcons name="keyboard-arrow-down" size={30} />
          </TouchableOpacity>
        )}
      </SafeAreaView>
    </>
  );
};

export default TrendingPage;
