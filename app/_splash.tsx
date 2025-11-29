import { useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { initializeUser } from "../store/userSlice";
import { initializeTheme } from "../store/themeSlice";
import * as SecureStore from "expo-secure-store";

export default function SplashScreen() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { user, authChecked } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Load user and token from secure store
        const storedUser = await SecureStore.getItemAsync("user");
        const storedToken = await SecureStore.getItemAsync("token");
        const storedTheme = await SecureStore.getItemAsync("theme");

        if (storedTheme) {
          dispatch(initializeTheme(storedTheme as "light" | "dark"));
        }

        if (storedUser && storedToken) {
          dispatch(initializeUser({ user: JSON.parse(storedUser), token: storedToken }));
        } else {
          dispatch(initializeUser({ user: null, token: null }));
        }
      } catch (error) {
        console.error("Error initializing app:", error);
        dispatch(initializeUser({ user: null, token: null }));
      }
    };

    initializeApp();
  }, [dispatch]);

  useEffect(() => {
    if (authChecked) {
      if (user) {
        // Redirect based on user type
        if (user.type === "admin" || user.type === "Admin") {
          router.replace("/(admin_dashboard)/admin_home");
        } else {
          router.replace("/(dashboard)/home");
        }
      } else {
        router.replace("/(auth)/login");
      }
    }
  }, [authChecked, user, router]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

