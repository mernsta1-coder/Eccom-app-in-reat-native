import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
  show: {
   
  },
  showmore: {
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    alignItems: "center",
    paddingVertical: 2,
    borderRadius: 10,
    position: "absolute",
    flexDirection: "row",
    bottom: 5,
    alignSelf: "center",
  },
  noData: {
    marginTop: 40,
    textAlign: "center",
    fontSize: 16,
    color: "gray",
  },
  card: {
    width: 160,
    marginHorizontal: 8,
    marginVertical: 5,
    backgroundColor: "#fff",
    borderRadius: 12,
  },
  loading: {
    marginTop: 30,
    marginLeft: 20,
  },
  newList: {
    marginTop: 10,
  },
  image: {
    width: "100%",
    height: 140,
    borderRadius: 10,
  },

  title: {
    paddingStart: 7,
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
  },

  desc: {
    paddingStart: 5,
    fontSize: 12,
    color: "gray",
  },
  price: {
    paddingStart: 8,
    fontSize: 14,
    fontWeight: 600,
    marginTop: 4,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  ratingText: {
    fontSize: 12,
    marginLeft: 4,
  },
});