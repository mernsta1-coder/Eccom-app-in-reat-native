import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  prev: {
    color: "#999",
    fontSize: 15,
    fontWeight: "500",
  },
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    paddingHorizontal: 20,
    paddingTop: 50,
    justifyContent: "space-between",
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  stepText: {
    fontSize: 14,
    color: "#000",
    fontWeight: "500",
  },

  skip: {
    fontSize: 14,
    color: "#000",
    fontWeight: "600",
  },

  imageContainer: {
    marginTop: 20,
    width: "100%",
    marginBottom: 30,
  },

  image: {
    width: "100%",
    height: 270,
  },

  textContainer: {
    alignItems: "center",
    paddingHorizontal: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    marginBottom: 10,
  },

  desc: {
    fontSize: 13,
    color: "#888",
    textAlign: "center",
    lineHeight: 20,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  dots: {
    flexDirection: "row",
    alignItems: "center",
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#CCC",
    marginHorizontal: 4,
  },

  activeDot: {
    width: 18,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#000",
  },

  next: {
    color: "#FF3B5C",
    fontSize: 15,
    fontWeight: "600",
  },
});
