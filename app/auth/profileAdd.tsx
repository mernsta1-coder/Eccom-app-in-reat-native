import AsyncStorage from "@react-native-async-storage/async-storage";
import { apiUrl } from "@/constants/api";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { SafeAreaView } from "react-native-safe-area-context";

const ProfileAdd = () => {
  const router = useRouter();

  const [bankAdress, setBankAdress] = useState({
    pincode: "",
    address: "",
    city: "",
    state: "",
    country: "",
  });

  const [bankAccount, setBankAccount] = useState({
    number: "",
    name: "",
    ifsc: "",
  });

  const state = [
    { label: "Punjab", value: "Punjab" },
    { label: "Haryana", value: "Haryana" },
    { label: "UK", value: "UK" },
  ];

  const handleSubmit = async () => {
    try {
      const token = await AsyncStorage.getItem("userToken");

      const res = await axios.put(
        apiUrl("/bank-address"),
        {
          acc_number: bankAccount.number,
          name: bankAccount.name,
          ifsc: bankAccount.ifsc,
          address: bankAdress.address,
          city: bankAdress.city,
          state: bankAdress.state,
          country: bankAdress.country,
          pincode: bankAdress.pincode,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.status == 200) {
        router.push("/auth/profile");
      }
    } catch (err) {
      console.log("err", err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAwareScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Business Address Details</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Pincode</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Pincode"
            onChangeText={(text) =>
              setBankAdress((prev) => ({ ...prev, pincode: text }))
            }
          />

          <Text style={styles.label}>Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full address"
            onChangeText={(text) =>
              setBankAdress((prev) => ({ ...prev, address: text }))
            }
          />

          <Text style={styles.label}>City</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your city"
            onChangeText={(text) =>
              setBankAdress((prev) => ({ ...prev, city: text }))
            }
          />

          <Text style={styles.label}>State</Text>
          <Dropdown
            style={styles.dropdown}
            data={state}
            value={bankAdress.state}
            labelField="label"
            valueField="value"
            placeholder="Select state"
            onChange={(item) =>
              setBankAdress((prev) => ({ ...prev, state: item.value }))
            }
          />

          <Text style={styles.label}>Country</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your country"
            onChangeText={(text) =>
              setBankAdress((prev) => ({ ...prev, country: text }))
            }
          />
        </View>

        <Text style={styles.title}>Bank Account Details</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Account Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter account number"
            value={bankAccount.number}
            onChangeText={(text) =>
              setBankAccount((prev) => ({ ...prev, number: text }))
            }
          />

          <Text style={styles.label}>Account Holder Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter name as per bank"
            value={bankAccount.name}
            onChangeText={(text) =>
              setBankAccount((prev) => ({ ...prev, name: text }))
            }
          />

          <Text style={styles.label}>IFSC Code</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter IFSC"
            value={bankAccount.ifsc}
            onChangeText={(text) =>
              setBankAccount((prev) => ({ ...prev, ifsc: text }))
            }
          />

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default ProfileAdd;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    padding: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#111",
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 3,
  },

  label: {
    fontSize: 14,
    marginTop: 10,
    marginBottom: 5,
    color: "#333",
    fontWeight: "500",
  },

  input: {
    borderWidth: 1,
    flexGrow: 1,
    flexShrink: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#fafafa",
  },

  dropdown: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#fafafa",
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
