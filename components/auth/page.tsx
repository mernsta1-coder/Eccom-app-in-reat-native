import { MaterialCommunityIcons } from "@expo/vector-icons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { usePathname, useRouter } from "expo-router";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
type FieldName = "email" | "password" | "confirmPassword";
type SecureField = "password" | "confirmPassword";

type Field = {
  name: FieldName;
  placeholder: string;
  secureTextEntry?: boolean;
};

type Props<T extends Record<string, string>> = {
  fields: { name: keyof T; placeholder: string }[];
  form: T;
  onChange: (name: keyof T, value: string) => void;
  page: string;
  handleSubmit: () => void;
  onChangeError: (name: keyof T, value: string) => void;
  error: T;
  handlePress: (name: SecureField) => void;
  secureText: Partial<Record<SecureField, boolean>>;
};

const Page = <T extends Record<string, string>>({
  fields,
  form,
  onChange,
  page,
  handleSubmit,
  onChangeError,
  error,
  handlePress,
  secureText,
}: Props<T>) => {
  const pathname = usePathname();
  const router = useRouter();
  console.log("pathname", pathname);
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {page == "login" ? (
          <Text style={styles.heading}>Welcome{"\n"}Back!</Text>
        ) : (
          <Text style={styles.heading}>Create an{"\n"} Account</Text>
        )}

        {fields.map((field) => (
          <View key={String(field.name)} style={styles.inputWrapper}>
            <TextInput
              placeholder={field.placeholder}
              value={form[field.name as keyof T]}
              onChangeText={(text) => onChange(field.name as keyof T, text)}
              secureTextEntry={
                field.name === "password" || field.name === "confirmPassword"
                  ? secureText[field.name]
                  : false
              }
              style={styles.input}
              placeholderTextColor="#888"
            />
            {field.name === "email" ? (
              <MaterialIcons name="person" size={25} style={styles.firsticon} />
            ) : (
              <MaterialIcons name="lock" size={25} style={styles.firsticon} />
            )}
            {field.name === "password" && (
              <TouchableOpacity
                onPress={() => handlePress(field.name as SecureField)}
              >
                <MaterialCommunityIcons
                  name={
                    secureText[field.name as SecureField]
                      ? "eye-off-outline"
                      : "eye-outline"
                  }
                  size={20}
                  style={styles.endBtn}
                />
              </TouchableOpacity>
            )}
            {field.name === "confirmPassword" && (
              <TouchableOpacity
                onPress={() => handlePress(field.name as SecureField)}
              >
                <MaterialCommunityIcons
                  name={
                    secureText[field.name as SecureField]
                      ? "eye-off-outline"
                      : "eye-outline"
                  }
                  size={20}
                  style={styles.endBtn}
                />
              </TouchableOpacity>
            )}

            {error[field.name] ? (
              <Text style={styles.errorText}>{error[field.name]}</Text>
            ) : null}
          </View>
        ))}

        {page === "login" && (
          <TouchableOpacity onPress={() => router.push("/auth/forgot")}>
            <Text style={styles.forgot}>Forgot Password?</Text>
          </TouchableOpacity>
        )}

        {page === "register" && (
          <Text style={styles.outerText}>
            By clicking the <Text style={styles.innerBtn}>Register</Text> botton
            you agree{"\n"} to the public offer
          </Text>
        )}
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>
            {page == "login" ? "Login" : "Create Account"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.or}>- OR Continue with -</Text>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.iconBtn}>
            <Image
              source={require("../../assets/images/gogole.png")}
              style={{ width: 20, height: 20 }}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconappleBtn}>
            <MaterialIcons name="apple" size={30} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconfaceBtn}>
            <Text style={styles.faceicon}>f</Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "row",
          }}
        >
          {pathname === "/auth/login" ? (
            <>
              <Text style={{ marginRight: 5 }}>Create an account</Text>

              <TouchableOpacity
                onPress={() => router.replace("/auth/register")}
              >
                <Text style={styles.signupLink}>SignUp</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={{ marginRight: 5 }}>I already have an account</Text>

              <TouchableOpacity onPress={() => router.replace("/auth/login")}>
                <Text style={styles.signupLink}>Login</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </View>
  );
};

export default Page;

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
    justifyContent: "center",
  },
  container: {
    margin: 20,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 16,
  },
  heading: {
    fontSize: 40,
    fontWeight: "700",
    marginBottom: 20,
  },
  inputWrapper: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginTop: 30,
  },
  input: {
    height: 45,
    borderRadius: 10,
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
