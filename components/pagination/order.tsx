import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

type items = {
  product_id: number;
  price: number;
  quantity: number;
  size: string;
};
type OrderType = {
  id: string;
  paymentStatus: string;
  totalAmount: number;
  items: items[];
};
type ProductsListProps = {
  orders?: OrderType[];
};
const ProductsList = ({ orders }: ProductsListProps) => {
  const renderItem = (item: OrderType) => {
    console.log("item", item);
    console.log("dont render")
    return (
      <View style={styles.card}>
        <Text style={styles.orderId}>Order ID: {item.id}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Payment:</Text>
          <Text
            style={[
              styles.value,
              item.paymentStatus === "paid" ? styles.success : styles.pending,
            ]}
          >
            {item.paymentStatus}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Total Amount:</Text>
          <Text style={styles.value}>₹{item.totalAmount}</Text>
        </View>
        {item.items.map((item, index) => (
          <View style={styles.row} key={index}>
            <Text style={styles.label}>Price:</Text>
            <Text style={styles.value}>₹{item.price}</Text>

            <Text style={styles.label}>Qty:</Text>
            <Text style={styles.value}>{item.quantity}</Text>

            <Text style={styles.label}>Size:</Text>
            <Text style={styles.value}>{item.size}</Text>
          </View>
        ))}
      </View>
    );
  };
  return (
    <FlatList
      data={orders}
      keyExtractor={React.useCallback(
        (item: OrderType, index: number) => `${item.id}-${index}`,
        [],
      )}
      renderItem={React.useCallback(
        ({ item }: { item: OrderType }) => renderItem(item),
        [],
      )}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={<Text style={styles.empty}>No Orders Found</Text>}
      contentContainerStyle={{ paddingBottom: 30 }}
      initialNumToRender={5}
      maxToRenderPerBatch={5}
      windowSize={5}
      removeClippedSubviews={true}
    />
  );
};

export default React.memo(ProductsList);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 18,
    color: "#111",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    elevation: 3,
  },

  orderId: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
    color: "#111",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  label: {
    color: "#666",
    fontSize: 14,
  },

  value: {
    color: "#111",
    fontWeight: "600",
    fontSize: 14,
  },

  success: {
    color: "green",
  },

  pending: {
    color: "orange",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
    color: "#666",
    fontSize: 16,
  },
});
function useSurveyAnswers(): { answers: any; updateAnswer: any } {
  throw new Error("Function not implemented.");
}
