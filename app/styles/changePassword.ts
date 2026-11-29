import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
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