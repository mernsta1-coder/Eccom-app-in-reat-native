import axios from "axios";
import { apiUrl } from "@/constants/api";
import { usePathname, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const FilterScreen = () => {
  const router = useRouter();
  const pathname = usePathname();

  const [sizes, setSizes] = useState<string[]>([]);
  const [genders, setGenders] = useState<string[]>([]);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedGender, setSelectedGender] = useState<string | null>(null);

  useEffect(() => {
    fetchFilters();
  }, []);

  const fetchFilters = async () => {
    const res = await axios.get(
      apiUrl("/get-filters"),
      {
        headers: {
          "ngrok-skip-browser-warning": "true",
        },
      },
    );

    setSizes(res.data.sizes);
    setGenders(res.data.genders);
  };

  const applyFilters = () => {
    router.replace({
      pathname: "/clothPage/searchPage",
      params: {
        size: selectedSize,
        gender: selectedGender,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Filters</Text>

      <Text style={styles.label}>Sizes</Text>
      <View style={styles.row}>
        {sizes.map((size) => (
          <TouchableOpacity
            key={size}
            onPress={() => setSelectedSize(size)}
            style={[styles.box, selectedSize === size && styles.selected]}
          >
            <Text>{size}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Gender</Text>
      <View style={styles.row}>
        {genders.map((g) => (
          <TouchableOpacity
            key={g}
            onPress={() => setSelectedGender(g)}
            style={[styles.box, selectedGender === g && styles.selected]}
          >
            <Text>{g}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.button} onPress={applyFilters}>
        <Text style={{ color: "white" }}>Apply Filters</Text>
      </TouchableOpacity>
    </View>
  );
};

export default FilterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  label: { marginTop: 10, fontWeight: "600" },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  box: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginTop: 5,
  },
  selected: {
    backgroundColor: "#ddd",
  },
  button: {
    marginTop: 20,
    backgroundColor: "black",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
});
