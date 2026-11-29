import AsyncStorage from "@react-native-async-storage/async-storage";
import { apiUrl } from "@/constants/api";
import axios from "axios";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { styles } from "../styles/createCloth";

export default function ProductCreateScreen() {
  const router = useRouter();
  const [images, setImages] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [gender, setGender] = useState("");
  const [trending, setTrending] = useState(false);

  const [sizes, setSizes] = useState([
    { size: "S", stock: "0" },
    { size: "M", stock: "0" },
    { size: "L", stock: "0" },
    { size: "XL", stock: "0" },
  ]);

  const [loading, setLoading] = useState(false);

  const pickImages = async () => {
    await AsyncStorage.removeItem("userToken");
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      orderedSelection: true,
      selectionLimit: 10,
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setImages(result.assets);
    }
  };

  const updateStock = (index: number, value: string) => {
    const updated = [...sizes];
    updated[index].stock = value;
    setSizes(updated);
  };

  const createProduct = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("userToken");

      const formData = new FormData();

      images.forEach((img, index) => {
        formData.append("image", {
          uri: img.uri,
          name: `image${index}.jpg`,
          type: "image/jpeg",
        } as any);
      });

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("gender", gender);
      formData.append("is_trending", String(trending));
      formData.append("size", JSON.stringify(sizes));

      const res = await axios.post(
        apiUrl("/create-product"),
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        },
      );
      if (res.status == 200) {
        Toast.show({
          type: "success",
          text1: "Successfully created",
        });
        setTimeout(() => {
          router.push("/(tabs)/homePage");
        }, 1500);
      }
      console.log("res.data", res);
    } catch (error: any) {
      console.log(error.response?.data || error);
      Alert.alert("Error", "Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <Text style={styles.heading}>Create Product</Text>

        <TouchableOpacity style={styles.uploadBtn} onPress={pickImages}>
          <Text style={styles.btnText}>Select multiple Images</Text>
        </TouchableOpacity>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {images.map((img, i) => (
            <Image key={i} source={{ uri: img.uri }} style={styles.image} />
          ))}
        </ScrollView>

        <TextInput
          placeholder="Product Name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Description"
          style={styles.input}
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <TextInput
          placeholder="Price"
          style={styles.input}
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <TextInput
          placeholder="Category"
          style={styles.input}
          value={category}
          onChangeText={setCategory}
        />

        <TextInput
          placeholder="Gender (Men/Women/Unisex)"
          style={styles.input}
          value={gender}
          onChangeText={setGender}
        />

        <Text style={styles.label}>Stock Sizes</Text>

        {sizes.map((item, index) => (
          <View key={index} style={styles.sizeRow}>
            <Text style={styles.sizeText}>{item.size}</Text>

            <TextInput
              placeholder="Stock"
              keyboardType="numeric"
              style={styles.stockInput}
              value={item.stock}
              onChangeText={(val) => updateStock(index, val)}
            />
          </View>
        ))}

        <View style={styles.switchRow}>
          <Text style={styles.label}>Trending Product</Text>
          <Switch value={trending} onValueChange={setTrending} />
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={createProduct}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>Create Product</Text>
          )}
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
