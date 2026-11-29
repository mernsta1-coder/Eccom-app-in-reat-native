import { role } from "@/app/services/auth/token";
import { apiUrl } from "@/constants/api";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useRouter } from "expo-router";
import {address,bank,props} from "@/app/types/profile"
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

const CheckoutPage = () => {
  const router = useRouter();
  const [data, setdata] = useState<props | null>(null);
  const [disabled, setDisabled] = useState(false);
  const fetchUserData = async () => {
    try {
      const token = await AsyncStorage.getItem("userToken");
      const res = await axios.get(
        apiUrl("/bank-address"),
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log("res.data", res.data.bank);
      setdata(res.data);
    } catch (err: any) {
      console.log("err", err);
      Toast.show({
        type: "error",
        text1: err?.response?.data.detail,
        text2: "please login again",
      });
    }
  };
  useEffect(() => {
    fetchUserData();
    role({ setDisabled });
  }, []);
  const handleLogout = async () => {
    await AsyncStorage.removeItem("userToken");
    router.dismissAll();
    router.replace("/");
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <TouchableOpacity
          onPress={handleLogout}
          style={{
            backgroundColor: "blue",
            paddingHorizontal: 8,
            paddingVertical: 5,
            borderRadius: 10,
          }}
        >
          <Text style={{ color: "white" }}>LogOut</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.profileContainer}>
          <Image
            source={{
              uri: data?.address?.image,
            }}
            style={styles.avatar}
          />
          <View style={styles.editIcon}>
            <Ionicons name="pencil" size={12} color="#fff" />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Personal Details</Text>

        <Input label="Email Address" value={data?.address.email} />
        <Input label="Password" value="***********" secure />
        <TouchableOpacity onPress={() => router.replace("/auth/forgot")}>
          <Text style={styles.linkText}>Change Password</Text>
        </TouchableOpacity>

        {disabled ? (
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={() => router.push("/clothPages/createCloth")}
          >
            <Text style={styles.saveText}>Create Products</Text>
          </TouchableOpacity>
        ) : null}

        <Text style={styles.sectionTitle}>Business Address Details</Text>

        <Input label="Pincode" value={data?.address?.pincode} />
        <Input label="Address" value={data?.address?.address} />
        <Input label="City" value={data?.address?.city} />

        <Text style={styles.label}>State</Text>
        <View style={styles.dropdown}>
          <Text>{data?.address?.state}</Text>
          <Ionicons name="chevron-down" size={18} />
        </View>

        <Input label="Country" value={data?.address?.country} />

        <Text style={styles.sectionTitle}>Bank Account Details</Text>

        <Input label="Bank Account Number" value={data?.bank?.acc_number} />
        <Input label="Account Holder’s Name" value={data?.bank?.name} />
        <Input label="IFSC Code" value={data?.bank?.ifsc} />

      
      </ScrollView>
    </SafeAreaView>
  );
};

const Input = ({ label, value, secure }: any) => {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        secureTextEntry={secure}
        style={styles.input}
        editable={false}
      />
    </View>
  );
};

export default CheckoutPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    backgroundColor: "#fff",
    marginHorizontal: 20,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  profileContainer: {
    alignItems: "center",
    marginVertical: 10,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },

  editIcon: {
    position: "absolute",
    bottom: -2,
    right: 140,
    backgroundColor: "#ff4d6d",
    padding: 5,
    borderRadius: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 10,
  },

  label: {
    fontSize: 12,
    color: "#666",
    marginBottom: 5,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fafafa",
  },

  dropdown: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fafafa",
    marginBottom: 12,
  },

  linkText: {
    color: "red",
    fontSize: 12,
    textAlign: "right",
    marginTop: -5,
    marginBottom: 10,
  },

  saveBtn: {
    backgroundColor: "#ff2d55",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 25,
  },

  saveText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
