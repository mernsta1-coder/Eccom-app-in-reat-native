import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  headerTitle: { fontSize: 16, fontWeight: "600" },

  card: {
    flexDirection: "row",
    padding: 12,
    margin: 12,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 12,
  },

  image: {
    width: 90,
    height: 110,
    borderRadius: 10,
    backgroundColor: "#f5f5f5",
  },

  title: { fontSize: 15, fontWeight: "700" },
  subtitle: { color: "gray", fontSize: 12 },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    flexWrap: "wrap",
  },

  label: {
    fontSize: 12,
    color: "gray",
    marginRight: 6,
  },

  dropdown: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: "#fafafa",
  },

  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    marginLeft: 8,
    borderRadius: 6,
    paddingHorizontal: 6,
  },

  qtyBtn: {
    fontSize: 18,
    paddingHorizontal: 6,
  },

  delivery: {
    marginTop: 8,
    fontSize: 12,
    color: "#28a745",
  },

  sectionColumn: {
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#eee",
  },

  sectionTitle: {
    fontWeight: "600",
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
    borderTopWidth: 1,
    borderColor: "#eee",
    alignItems: "center",
  },

  button: {
    backgroundColor: "#ff3b5c",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
});
