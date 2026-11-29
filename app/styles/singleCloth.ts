import { Dimensions,StyleSheet } from "react-native";

const { width } = Dimensions.get("window");
export const styles = StyleSheet.create({
  text5: {
    fontSize: 16,
    fontWeight: 600,
  },
  text4: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },
  text3: {
    marginTop: 15,
    marginHorizontal: 20,
    fontSize: 20,
    fontWeight: 600,
  },
  text2: {
    fontWeight: 600,
    marginLeft: 35,
    fontSize: 16,
    marginTop: 5,
  },
  View1: {
    height: 60,
    backgroundColor: "#FFCCD5",
    marginHorizontal: 10,
    borderRadius: 10,
  },
  text1: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 10,
  },
  actionWrapper: {
    flexDirection: "row",
    marginHorizontal: 12,
    marginTop: 10,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    overflow: "hidden",
  },

  similarBtn: {
    flex: 1,
    flexDirection: "row",
    borderWidth: 1,
    gap: 6,
    paddingVertical: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#e5e7eb",
    borderRadius: 5,
  },

  compareBtn: {
    flex: 1,
    flexDirection: "row",
    borderWidth: 1,
    gap: 6,
    paddingVertical: 10,
    justifyContent: "center",
    marginHorizontal: 3,
    alignItems: "center",
    borderColor: "#e5e7eb",
    borderRadius: 5,
  },

  similarText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },

  compareText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },
  filter: {
    flexDirection: "row",
    marginLeft: 10,
    backgroundColor: "white",
    paddingStart: 10,
    borderRadius: 5,
  },
  filterText: {},
  sort: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    paddingStart: 10,
    paddingEnd: 5,
    borderRadius: 5,
  },
  loading: {
    marginTop: 200,
  },
  innerShadow: {
    position: "absolute",
    top: 2,
    left: 2,
    right: 2,
    bottom: 2,
    borderRadius: 30,

    backgroundColor: "rgba(0,0,0,0.08)",
  },
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },

  textContainer: {
    height: 38,
    justifyContent: "center",
    paddingLeft: 35,
    paddingRight: 20,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    marginLeft: -25,
    overflow: "hidden",
  },

  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  icom: {
    opacity:1
  },
  iconcircle: {
    width: 55,
    borderWidth: 1,
    height: 55,
    borderRadius: 50,
    backgroundColor: "#2ecc71",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  circle: {
    borderWidth: 1,
    width: 55,
    height: 55,
    borderRadius: 50,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  icon: {
    height: 30,
    width: 30,
    borderRadius: 50,
    borderWidth: 1,
    marginEnd: 15,
  },
  image: {
    marginTop: 20,
    width: width - 20,
    height: 250,
    resizeMode: "cover",
    marginHorizontal: 10,
    borderRadius: 20,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#ccc",
    margin: 3,
  },
  activeDot: {
    backgroundColor: "red",
    width: 8,
    height: 8,
  },
  sizeText: {
    marginLeft: 15,
    fontSize: 16,
    fontWeight: "600",
  },
  sizeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    margin: 10,
  },
  sizeBox: {
    borderWidth: 1,
    borderColor: "#ff5a5f",
    padding: 8,
    borderRadius: 6,
    margin: 5,
  },
  activeSize: {
    backgroundColor: "#ff5a5f",
  },
  sizeTextBtn: {
    color: "#ff5a5f",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    margin: 15,
  },
  price: {
    fontSize: 18,
    color: "green",
    marginHorizontal: 15,
  },
  section: {
    fontSize: 16,
    fontWeight: "600",
    margin: 15,
  },
  details: {
    marginHorizontal: 15,
    color: "#555",
  },
  bottom: {
    flexDirection: "row",
    padding: 10,
    borderColor: "#eee",
  },
  cartBtn: {
    flex: 1,
    flexDirection: "row",
    height: 40,
    alignItems: "center",
    borderRadius: 12,
    marginRight: 5,
    backgroundColor: "#3b82f6",
  },
  buyBtn: {
    flex: 1,
    height: 40,
    backgroundColor: "#2ecc71",
    paddingEnd: 15,
    flexDirection: "row",
    borderRadius: 10,
    marginLeft: 5,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
  btnText2: {
    color: "#fff",
    fontWeight: "600",
  },
});
