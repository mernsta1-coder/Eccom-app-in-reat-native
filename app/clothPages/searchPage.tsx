import { styles } from "@/app/styles/searchPage";
import { apiUrl } from "@/constants/api";
import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Keyboard,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

type Product = {
  id: number;
  name: string;
  product_details: string;
  price: number;
  image_url: string;
};
const SearchPage = () => {
  const { search, size, gender, min_price, max_price } = useLocalSearchParams();

  const minPriceValue = min_price ? Number(min_price) : undefined;
  const maxPriceValue = max_price ? Number(max_price) : undefined;

  useEffect(() => {
    if (search || size || gender || minPriceValue || maxPriceValue) {
      setIsInitialLoad(false);
      fetchProducts(
        search as string,
        size as string,
        gender as string,
        minPriceValue as number,
        maxPriceValue as number,
      );
    }
  }, [search, size, gender, maxPriceValue, minPriceValue]);
  useEffect(() => {
    if (search) {
      setmySearch(Array.isArray(search) ? search[0] : search);
    }
  }, [search]);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const router = useRouter();
  const [mysearch, setmySearch] = useState("");
  const [products, setproducts] = useState<Product[]>([]);
  const [loading, setloading] = useState(false);
  const leftColumn = products.filter((_, index) => index % 2 === 0);
  const rightColumn = products.filter((_, index) => index % 2 !== 0);
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const handleSearch = (text: string) => {
    setmySearch(text);
    setIsInitialLoad(false);
    if (text.trim().length === 0) {
      setSuggestions([]);
      setIsInitialLoad(true);
      fetchProducts("");
      setShowSuggestions(false);
      return;
    }

    const filtered = products.filter((item) =>
      item.name.toLowerCase().includes(text.toLowerCase()),
    );

    const unique = Array.from(
      new Map(filtered.map((item) => [item.name, item])).values(),
    ).slice(0, 5);

    setSuggestions(unique);
    setShowSuggestions(true);

    fetchProducts(text);
  };
  const fetchProducts = async (
    text: any | "",
    size?: string,
    gender?: string,
    minPriceValue?: number,
    maxPriceValue?: number,
  ) => {
    setmySearch(text);
    console.log("size", minPriceValue, maxPriceValue);
    setloading(true);

    try {
      const res = await axios.get(
        apiUrl("/get-all-products"),
        {
          params: {
            search: text,
            size: size,
            gender: gender,
            min_price: minPriceValue,
            max_price: maxPriceValue,
            offset: 0,
          },
        },
      );
      console.log("res.dT", res.data);
      setproducts(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setloading(false);
    }
  };
  const renderItem = (item: Product, index: number, column: string) => {
    const isBig =
      (column === "left" && index % 2 === 1) ||
      (column === "right" && index % 2 === 0);

    return (
      <TouchableOpacity
        onPress={() => {
          router.push({
            pathname: "/clothPages/singleCloth",
            params: { id: item.id },
          });
        }}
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
        <View style={{ flex: 1, marginTop: 15 }}>
          <TextInput
            autoFocus={true}
            placeholder="Search products..."
            value={mysearch}
            onChangeText={handleSearch}
            style={{
              backgroundColor: "#fff",
              padding: 10,
              borderRadius: 8,
              marginHorizontal: 15,
            }}
          />
          {showSuggestions && suggestions.length > 0 && (
            <View style={styles.suggestionBox}>
              {suggestions.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.suggestionItem}
                  onPress={() => {
                    setmySearch(item.name);
                    setShowSuggestions(false);
                    fetchProducts(item.name);
                    Keyboard.dismiss();
                  }}
                >
                  <Text>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          <View style={styles.thirdContainer}>
            <View style={styles.filter}>
              <TouchableOpacity
                style={styles.sort}
                onPress={() => {
                  Keyboard.dismiss();
                  router.push({
                    pathname: "/filters/filterModal",
                    params: { search: mysearch },
                  });
                }}
              >
                <Text style={{}}>Filter</Text>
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
          <ScrollView>
            {isInitialLoad ? null : loading ? (
              <Text style={styles.loading}> Loading....</Text>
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
        
      </SafeAreaView>
    </>
  );
};

export default SearchPage;
