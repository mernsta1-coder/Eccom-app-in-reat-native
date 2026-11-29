import { useColorScheme } from "@/hooks/use-color-scheme";
import {
  LibreCaslonText_400Regular,
  LibreCaslonText_700Bold,
  useFonts,
} from "@expo-google-fonts/libre-caslon-text";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { StripeProvider } from "@stripe/stripe-react-native";
import * as Linking from "expo-linking";
import { Stack, useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { KeyboardProvider } from "react-native-keyboard-controller";
import "react-native-reanimated";
import Toast from "react-native-toast-message";

const stripePublishableKey = process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY;

if (!stripePublishableKey) {
  throw new Error(
    "Missing EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY. Configure it in my-app/.env.",
  );
}

SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [isReady, setIsReady] = useState(false);
  const [loaded] = useFonts({
    LibreCaslonText_400Regular,
    LibreCaslonText_700Bold,
  });
  const router = useRouter();

  useEffect(() => {
    const sub = Linking.addEventListener("url", (event) => {
      const url = event.url;
      console.log("DEEP LINK:", url);

      if (url.startsWith("myapp://success")) {
        router.replace("/cart/success");
      }

      if (url.startsWith("myapp://cancel")) {
        router.replace("/cart/failed");
      }
    });

    return () => sub.remove();
  }, []);
  useEffect(() => {
    async function loadApp() {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setIsReady(true);
    }

    loadApp();
  }, []);
  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);
  if (!isReady) {
    return null;
  }

  return (
    <StripeProvider publishableKey={stripePublishableKey}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <KeyboardProvider>
          <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen
              name="(tabs)/getCart"
              options={{ headerShown: false }}
            />
            <Stack.Screen name="auth/login" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="auth/register"
              options={{ headerShown: false }}
            />
            <Stack.Screen name="auth/forgot" options={{ headerShown: false }} />
            <Stack.Screen
              name="(tabs)/homePage"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="filters/filterModal"
              options={{
                presentation: "transparentModal",
                animation: "slide_from_bottom",
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="clothPages/searchPage"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="(tabs)/trendingPage"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="auth/profile"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="clothPages/singleCloth"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="auth/profileAdd"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="clothPages/categories"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="clothPages/createCloth"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="(tabs)/getorders"
              options={{ headerShown: false }}
            />

            <Stack.Screen
              name="startPages/gettingStarted"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="auth/verifyOtp"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="payment/makePayment"
              options={{ headerShown: false }}
            />
            <Stack.Screen name="cart/buyNow" options={{ headerShown: false }} />
            <Stack.Screen
              name="cart/stripeWebView"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="cart/makePayment"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="auth/changePassword"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="cart/success"
              options={{
                presentation: "transparentModal",
                animation: "fade",
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="modal"
              options={{ presentation: "modal", title: "Modal" }}
            />
          </Stack>
        </KeyboardProvider>
        <Toast />

        <StatusBar style="auto" />
      </ThemeProvider>
    </StripeProvider>
  );
}
