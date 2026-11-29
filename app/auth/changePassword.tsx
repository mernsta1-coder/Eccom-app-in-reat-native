import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { apiUrl } from "@/constants/api";
import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import { styles } from "../styles/changePassword";
import React, { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { handleValidate } from "../services/auth/common";
import Toast from "react-native-toast-message";

const forgot = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const disabled = useRef(false);
  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleChange = (
    name: "password" | "confirmPassword",
    value: string,
  ) => {
    const updatedForm = { ...form, [name]: value };

    setForm(updatedForm);

    handleValidate({
      name,
      value,
      setError,
      error,
      form: updatedForm,
    });
  };
  const { email } = useLocalSearchParams();
  const handleSubmit = async () => {
    if (disabled.current) return;
    disabled.current = true;

    setTimeout(() => {
      disabled.current = false;
    }, 3000);
    let hasError = false;

    const newError = {
      password: "",
      confirmPassword: "",
    };

    if (form.password === "") {
      newError.password = "Field is required";
      hasError = true;
    }

    if (form.confirmPassword === "") {
      newError.confirmPassword = "Field is required";
      hasError = true;
    }

    setError(newError);

    if (hasError) return;
    try {
      const res = await axios.post(
        apiUrl("/reset-password"),
        {
          email: email,
          new_password: form.password,
        },
      );
      if (res.status == 200) {
        router.replace({
          pathname: "/auth/login",
        });
      }
      console.log("res,paass", res.data);
    } catch (err: any) {
        Toast.show({
          type: "error",
          text1: err?.response?.data?.detail,
        });
    }
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.heading}>Verify{"\n"}Otp</Text>

        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="enter new Password"
            value={form.password}
            onChangeText={(text) => handleChange("password", text)}
            style={styles.input}
            placeholderTextColor="#888"
            secureTextEntry={!showPassword}
          />

          <MaterialIcons name="email" size={25} style={styles.firsticon} />
          <TouchableOpacity
            style={styles.endBtn}
            onPress={() => setShowPassword(!showPassword)}
          >
            <MaterialIcons
              name={showPassword ? "visibility" : "visibility-off"}
              size={24}
              color="#555"
            />
          </TouchableOpacity>
          {error.password ? (
            <Text style={styles.errorText}>{error.password}</Text>
          ) : null}

         
        </View>
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="confirm your Password"
            value={form.confirmPassword}
            onChangeText={(text) => handleChange("confirmPassword", text)}
            style={styles.input}
            placeholderTextColor="#888"
            secureTextEntry={!showConfirm}
          />

          <MaterialIcons name="email" size={25} style={styles.firsticon} />
          <TouchableOpacity
            style={styles.endBtn}
            onPress={() => setShowConfirm(!showConfirm)}
          >
            <MaterialIcons
              name={showConfirm ? "visibility" : "visibility-off"}
              size={24}
              color="#555"
            />
          </TouchableOpacity>
          {error.confirmPassword ? (
            <Text style={styles.errorText}>{error.confirmPassword}</Text>
          ) : null}

         
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit}
          disabled={disabled.current}
        >
          <Text style={styles.buttonText}>Verify</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default forgot;

