import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
  suggestionBox: {
    backgroundColor: "white",
    marginHorizontal: 15,
    borderRadius: 8,
    marginTop: 5,
    elevation: 3,
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    zIndex: 10,
  },

  suggestionItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  sort: {
    flexDirection: "row",
    backgroundColor: "white",
    paddingStart: 10,
    paddingEnd: 5,
    borderRadius: 5,
  },
  thirdContainer: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "flex-end",
    marginRight: 20,
    marginBottom: 8,
  },
  filter: {
    flexDirection: "row",
    marginLeft: 10,
    backgroundColor: "white",
    paddingStart: 10,
    borderRadius: 5,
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
