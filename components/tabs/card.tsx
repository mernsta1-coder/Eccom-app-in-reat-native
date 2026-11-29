import { Ionicons } from "@expo/vector-icons";
import { apiUrl } from "@/constants/api";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Product = {
  id: number;
  name: string;
  product_details: string;
  price: number;
  image_url: string[];
};

type Props = {
  products: Product[];
};
type categories = {
  category: string;
};

export default function HomeProducts({ category }: categories) {
  const flatListRef = useRef<FlatList>(null);
  const [currentOffset, setCurrentOffset] = useState(0);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);
  const router = useRouter();
  let disabled = useRef(false);
  const [products, setproducts] = useState([]);

  const data = products.slice(1, 7);
  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        apiUrl(`/get-all-products?trending=true&category=${category}&offset=0`),
      );
      console.log("res", res.data);
      console.log("item.image", res.data.image);
      setproducts(res.data);
    } catch (err) {
      console.log("err", err);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleScroll = (e: any) => {
    const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;

    const isAtStart = contentOffset.x <= 0;
    const isAtEnd =
      contentOffset.x + layoutMeasurement.width >= contentSize.width - 10;

    setShowLeft(!isAtStart);
    setShowRight(!isAtEnd);
  };

  const scrollLeft = () => {
    flatListRef.current?.scrollToOffset({
      offset: Math.max(0, currentOffset - 200),
      animated: true,
    });
  };

  const scrollRight = () => {
    flatListRef.current?.scrollToOffset({
      offset: currentOffset + 200,
      animated: true,
    });
  };

  const handlePress = (id: any) => {
    if (disabled.current) {
      return;
    }
    disabled.current = true;

    setTimeout(() => {
      disabled.current = false;
    }, 1500);
    router.push({
      pathname: "/clothPages/singleCloth",
      params: { id: id },
    });
  };

  const renderItem = ({ item, index }: { item: Product; index: number }) => {
    return (
      <TouchableOpacity
        onPress={() => handlePress(item.id)}
        disabled={disabled.current}
      >
        <View style={styles.card}>
          <Image source={{ uri: item.image_url[0] }} style={styles.image} />

          <Text style={styles.title}>{item.name}</Text>

          <Text numberOfLines={2} style={styles.desc}>
            {item.product_details}
          </Text>

          <Text style={styles.price}>₹{item.price}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ position: "relative", marginTop: 10 }}>
      <FlatList
        data={data}
        ref={flatListRef}
        horizontal
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 8 }}
        showsHorizontalScrollIndicator={false}
        onScroll={(e) => {
          handleScroll(e);
          setCurrentOffset(e.nativeEvent.contentOffset.x);
        }}
      />
      {showLeft && (
        <TouchableOpacity style={styles.arrowLeft} onPress={scrollLeft}>
          <Ionicons name="chevron-back" size={20} color="white" />
        </TouchableOpacity>
      )}
      {showRight && (
        <TouchableOpacity style={styles.arrowRight} onPress={scrollRight}>
          <Ionicons name="chevron-forward" size={20} color="white" />
        </TouchableOpacity>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  arrowLeft: {
    position: "absolute",
    left: 5,
    top: "40%",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 8,
    borderRadius: 20,
    zIndex: 10,
  },
  arrowRight: {
    position: "absolute",
    right: 5,
    top: "40%",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 8,
    borderRadius: 20,
    zIndex: 10,
  },
  card: {
    width: 160,
    height: 220,
    margin: 6,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingBottom: 8,
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 140,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },

  title: {
    paddingHorizontal: 7,
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
  },

  desc: {
    paddingHorizontal: 7,
    fontSize: 12,
    color: "gray",
  },

  price: {
    paddingHorizontal: 7,
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 4,
  },
});
