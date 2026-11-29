import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { apiUrl } from "@/constants/api";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
const forgot = () => {
  let disabled = useRef(false);
  const [email, setEmail] = useState("");
  const router = useRouter();
  const [emailError, setEmailError] = useState("");
  const handleChange = (text: string) => {
    setEmail(text);

    const pattern = /^[a-zA-Z0-9]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;
    if (!pattern.test(text)) {
      setEmailError("invalid format");
    } else {
      setEmailError("");
    }
  };
  const handleSubmit = async () => {
    if (disabled.current) return;

    disabled.current = true;

    setTimeout(() => {
      disabled.current = false;
    }, 3000);
    if (email === "") {
      Toast.show({
        type: "error",
        text1: "Please Enter Email",
      });
      return;
    }
    console.log("email", email);
    try {
      const res = await axios.post(
        apiUrl("/forgot-password"),
        {
          email: email,
        },
      );
      if (res.status == 200) {
        router.replace({
          pathname: "/auth/verifyOtp",
          params: { email: email },
        });
      }
      console.log("res,paass", res.data);
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: err?.response?.data?.detail,
      });
      console.log("err", err);
    }
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.heading}>Forgot{"\n"}Password?</Text>

        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="enter your email address"
            value={email}
            onChangeText={handleChange}
            style={styles.input}
            placeholderTextColor="#888"
          />

          <MaterialIcons name="email" size={25} style={styles.firsticon} />

          {emailError ? (
            <Text style={styles.errorText}>{emailError}</Text>
          ) : null}
        </View>

        <Text style={styles.outerText}>
          <Text>*</Text> We will send you a message to set or reset your new
          password
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit}
          disabled={disabled.current}
        >
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default forgot;
const styles = StyleSheet.create({
  errorText: {
    color: "red",
    position: "absolute",
    bottom: -20,
    paddingStart: 10,
  },
  endBtn: {
    position: "absolute",
    right: 5,
    bottom: 10,
  },
  firsticon: {
    position: "absolute",
    top: 10,
    paddingHorizontal: 5,
  },
  outerText: {
    marginTop: 20,
    color: "#BDBDBD",
  },
  innerBtn: {
    color: "#ff4d6d",
  },
  iconfaceBtn: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ff4d6d",
  },
  faceicon: {
    fontSize: 20,
    color: "#1877F2",
    fontWeight: "bold",
  },
  iconappleBtn: {
    borderWidth: 1,
    borderColor: "#ff4d6d",
    padding: 7,
    borderRadius: 50,
  },
  wrapper: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "flex-start",
  },
  container: {
    margin: 20,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 16,
    marginTop: 30,
  },
  heading: {
    fontSize: 40,
    fontWeight: "700",
    marginBottom: 20,
  },
  inputWrapper: {
    borderWidth: 2,
    borderColor: "#ddd",
    borderRadius: 10,
    marginTop: 30,
  },
  input: {
    height: 45,
    backgroundColor: "#F5F5F5",
    paddingStart: 35,
  },
  forgot: {
    textAlign: "right",
    color: "#ff4d6d",
    marginBottom: 15,
    fontSize: 12,
  },
  button: {
    backgroundColor: "#ff4d6d",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  or: {
    textAlign: "center",
    color: "#777",
    marginBottom: 15,
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 15,
    marginBottom: 20,
  },
  iconBtn: {
    borderWidth: 1,
    borderColor: "#ff4d6d",
    padding: 12,
    borderRadius: 50,
  },
  signupText: {
    textAlign: "center",
    color: "#777",
  },
  signupLink: {
    color: "#ff4d6d",
    fontWeight: "600",
  },
});
