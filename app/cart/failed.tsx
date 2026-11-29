import { View, Text } from "react-native";

export default function PaymentFailed() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20, color: "red" }}>
        ❌ Payment Failed / Cancelled
      </Text>
    </View>
  );
}