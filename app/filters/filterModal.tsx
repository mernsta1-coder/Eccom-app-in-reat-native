import { MaterialCommunityIcons } from "@expo/vector-icons";
import { apiUrl } from "@/constants/api";
import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

const FilterScreen = () => {
  const router = useRouter();
  const { search } = useLocalSearchParams();
  const [sizes, setSizes] = useState<string[]>([]);
  const [genders, setGenders] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");

  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);

  const fetchFilters = async () => {
    const res = await axios.get(
      apiUrl("/get-filters"),
      {
        headers: {
          "ngrok-skip-browser-warning": "true",
        },
      },
    );
    console.log("res.data", res.data);

    setSizes(res.data.sizes);
    setGenders(res.data.genders);
  };
  useEffect(() => {
    fetchFilters();
  }, []);

  const applyFilters = () => {
    router.replace({
      pathname: "/clothPages/searchPage",
      params: {
        search: search,
        size: selectedSizes.join(","),
        gender: selectedGenders.join(","),
        min_price: minPrice ? minPrice : "",
        max_price: maxPrice ? maxPrice : "",
      },
    });
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  };
  const toggleGender = (g: string) => {
    setSelectedGenders((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g],
    );
  };
  return (
    <TouchableWithoutFeedback onPress={() => router.back()}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.container}>
            <View style={styles.header}>
              <Text style={styles.title}>Filters</Text>

              <TouchableOpacity onPress={() => router.back()}>
                <MaterialCommunityIcons name="close" size={28} />
              </TouchableOpacity>
            </View>

            <KeyboardAwareScrollView style={styles.container}>
              <Text style={styles.label}>Sizes</Text>
              <View style={styles.row}>
                {sizes.map((size) => (
                  <TouchableOpacity
                    key={size}
                    onPress={() => toggleSize(size)}
                    style={[
                      styles.box,
                      selectedSizes.includes(size) && styles.selected,
                    ]}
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
                    onPress={() => toggleGender(g)}
                    style={[
                      styles.box,
                      selectedGenders.includes(g) && styles.selected,
                    ]}
                  >
                    <Text>{g}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.label}>Price Range</Text>

              <View style={{ flexDirection: "row", gap: 10 }}>
                <TextInput
                  placeholder="Min Price"
                  keyboardType="numeric"
                  value={minPrice}
                  onChangeText={setMinPrice}
                  style={styles.input}
                />

                <TextInput
                  placeholder="Max Price"
                  keyboardType="numeric"
                  value={maxPrice}
                  onChangeText={setMaxPrice}
                  style={styles.input}
                />
              </View>
              <TouchableOpacity style={styles.button} onPress={applyFilters}>
                <Text style={{ color: "white" }}>Apply Filters</Text>
              </TouchableOpacity>
            </KeyboardAwareScrollView>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default FilterScreen;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  closeBtn: {
    padding: 5,
  },

  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },

  sheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,

    alignSelf: "stretch",
  },
  input: {
    flex: 1,
    flexGrow: 1,
    flexShrink: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },
  container: {
    padding: 20,
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    flexGrow: 0,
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
