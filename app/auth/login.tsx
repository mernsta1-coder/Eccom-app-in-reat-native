import Page from "@/components/auth/page";
import { apiUrl } from "@/constants/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import Toast from "react-native-toast-message";
import { handleValidate } from "../services/auth/common";
type SecureField = "password" | "confirmPassword";
type FieldName = "email" | "password";
const LoginScreen = () => {
  const router = useRouter();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState({
    email: "",
    password: "",
  });
  const [secureText, setSecureText] = useState<
    Partial<Record<SecureField, boolean>>
  >({
    password: false,
  });
  const fields: { name: FieldName; placeholder: string }[] = [
    { name: "email", placeholder: "Email" },
    { name: "password", placeholder: "Password" },
  ];

  const handleChange = (name: FieldName, value: string) => {
    handleValidate({ name, value, setError, error, form });
    setForm({ ...form, [name]: value });
  };
  const handleChangeError = (name: FieldName, value: string) => {
    setError({ ...error, [name]: value });
    console.log("qwertyuio", error.email);
    console.log("asdfghjkl", error.password);
  };

  const handleLogin = async () => {
    if (!form.email) {
      setError((prev) => ({
        ...prev,
        email: "Field is required",
      }));
    }
    if (!form.password) {
      setError((prev) => ({
        ...prev,
        password: "Field is required",
      }));
    }
    if (!form.password || !form.email) {
      return;
    }
    try {
      const res = await axios.post(
        apiUrl("/login"),
        {
          email: form.email,
          password: form.password,
        },
      );
      if (res.status == 200) {
        console.log("response200");
        await AsyncStorage.setItem("userToken", res.data.token);
        Toast.show({
          type: "success",
          text1: "Successfully Login",
        });
        setTimeout(() => {
          router.replace("/(tabs)/homePage");
        }, 1500);
      }
      console.log("response", res.data.token);
      console.log("response", res);
    } catch (err: any) {
      console.log("err", err);

      Toast.show({
        type: "error",
        text1: "Error",
        text2: err?.response?.data?.detail,
      });
    }
  };
  const handlePress = (name: SecureField) => {
    setSecureText((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };
  return (
    <Page
      fields={fields}
      form={form}
      onChange={handleChange}
      page="login"
      handleSubmit={handleLogin}
      onChangeError={handleChangeError}
      error={error}
      handlePress={handlePress}
      secureText={secureText}
    />
  );
};

export default LoginScreen;
