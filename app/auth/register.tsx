import Page from "@/components/auth/page";
import { apiUrl } from "@/constants/api";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import Toast from "react-native-toast-message";
import { handleValidate } from "../services/auth/common";
type SecureField = "password" | "confirmPassword";
type FieldName = "email" | "password" | "confirmPassword";
const register = () => {
  const router = useRouter();
  const [secureText, setSecureText] = useState<Record<SecureField, boolean>>({
    password: true,
    confirmPassword: true,
  });
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const feild: { name: FieldName; placeholder: string }[] = [
    { name: "email", placeholder: "email" },
    { name: "password", placeholder: "password" },
    { name: "confirmPassword", placeholder: "confirmPassword" },
  ];
  const handleChangeError = (name: FieldName, value: string) => {
    setError({ ...error, [name]: value });
    console.log("qwertyuio", error.email);
    console.log("asdfghjkl", error.password);
    console.log("zxcvbnm", error.confirmPassword);
  };
  const handleChange = (name: FieldName, value: string) => {
    handleValidate({ name, value, setError, error, form });
    setForm({ ...form, [name]: value });
  };

  const handleRegister = async () => {
    if (!form.email) {
      setError((prev) => ({
        ...prev,
        email: "Field is required",
      }));
    }
    if (!form.password) {
      setError((prev) => ({
        ...prev,
        password: "Field is  required",
      }));
    }
    if (!form.confirmPassword) {
      setError((prev) => ({
        ...prev,
        confirmPassword: "Field is Redquired",
      }));
    }
    if (!form.password || !form.email || !form.confirmPassword) {
      return;
    }
    try {
      const res = await axios.post(
        apiUrl("/register"),
        {
          email: form.email,
          password: form.password,
          confirmPassword: form.confirmPassword,
          role: "buyer",
        },
      );
      console.log("res.status", res);

      if (res.status == 200) {
        Toast.show({
          type: "success",
          text1: "Successfully Registered",
        });
        setTimeout(() => {
          router.push("/auth/login");
        }, 1500);
      }

      console.log("ress", res.status);
      setForm({
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (Err:any) {
      console.log(Err);

      Toast.show({
        type: "error",
        text1: "Error",
        text2:Err?.response?.data?.detail,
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
      fields={feild}
      form={form}
      onChange={handleChange}
      page="register"
      handleSubmit={handleRegister}
      onChangeError={handleChangeError}
      error={error}
      handlePress={handlePress}
      secureText={secureText}
    />
  );
};

export default register;
