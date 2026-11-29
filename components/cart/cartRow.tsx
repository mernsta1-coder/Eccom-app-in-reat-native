// CartCard.tsx

import React from "react";
import {
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { styles } from "@/app/styles/getCart";

export type CartItem = {
  id: string;
  product_id: number;
  product_name: string;
  price: number;
  quantity: number;
  size: string;
  image: string[];
};

export type CartProps = {
  item: CartItem;
  onAdd: (id: number, size: string) => void;
  onMinus: (id: number, size: string) => void;
};

// type Props = {
//   item: cart;
//   onAdd: (id: number, size: string) => void;
//   onMinus: (id: number, size: string) => void;
// };

export const CartCard = ({ item, onAdd, onMinus }: CartProps) => {
  const total = item.price * item.quantity;

  return (
    <View style={styles.View1}>
      <Image
        source={{ uri: item.image?.[0] }}
        style={styles.image1}
      />

      <View style={{ flex: 1, marginLeft: 20 }}>
        <Text style={styles.text1}>{item.product_name}</Text>

        <View style={{ flexDirection: "row", marginTop: 5 }}>
          <Text>Size: </Text>

          <View style={styles.View2}>
            <Text>{item.size}</Text>
          </View>
        </View>

        <Text
          style={{
            fontSize: 16,
            fontWeight: "bold",
            marginTop: 10,
          }}
        >
          ₹ {item.price}
        </Text>

        <View
          style={{
            flexDirection: "row",
            gap: 10,
            marginTop: 10,
          }}
        >
          <TouchableOpacity
            onPress={() =>
              onAdd(item.product_id, item.size)
            }
          >
            <MaterialCommunityIcons
              name="plus"
              size={22}
            />
          </TouchableOpacity>

          <Text>{item.quantity}</Text>

          <TouchableOpacity
            onPress={() =>
              onMinus(item.product_id, item.size)
            }
          >
            <MaterialCommunityIcons
              name="minus"
              size={22}
            />
          </TouchableOpacity>
        </View>

        <Text
          style={{
            marginTop: 10,
            backgroundColor: "red",
            color: "white",
            padding: 5,
            borderRadius: 10,
            alignSelf: "flex-end",
          }}
        >
          ₹ {total}
        </Text>
      </View>
    </View>
  );
};

export default React.memo(CartCard);