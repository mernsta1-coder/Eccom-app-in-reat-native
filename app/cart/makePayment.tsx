import Common from "@/components/tabs/common";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
export default function MakePayment() {
  const { url } = useLocalSearchParams();
  const router = useRouter();

  if (!url) {
    return <ActivityIndicator size="large" />;
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WebView
        source={{ uri: url as string }}
        startInLoadingState={true}
        renderLoading={() => <ActivityIndicator size="large" />}
        onShouldStartLoadWithRequest={(request) => {
          console.log("REQUEST URL:", request.url);

          if (request.url.startsWith("myapp://success")) {
            const url = request.url;
            const session_id = url.split("session_id=")[1];

            router.replace({
              pathname: "/cart/success",
              params: { session_id },
            });

            return false;
          }

          return true;
        }}
        onNavigationStateChange={(navState) => {
          console.log("NAV URL:", navState.url);
          if (navState.url.includes("checkout.stripe.com")) {
            if (navState.url.startsWith("myapp://success")) {
              router.replace("/cart/success");
            }
          }

          if (navState.url.startsWith("myapp://cancel")) {
            router.replace("/cart/failed");
          }
        }}
      />
    
    </SafeAreaView>
  );
}
