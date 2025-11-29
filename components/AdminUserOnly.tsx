import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import { useRouter } from "expo-router";
import { useEffect, ReactNode } from "react";
import { ActivityIndicator, View, StyleSheet, Text } from "react-native";

export default function AdminUserOnly({ children }: { children: ReactNode }) {
  const { user, authChecked } = useSelector((state: RootState) => state.user);
  const router = useRouter();

  useEffect(() => {
    if (authChecked && !user) {
      router.replace("/(auth)/login");
    } else if (authChecked && user && user.type !== "admin" && user.type !== "Admin") {
      router.replace("/(dashboard)/home");
    }
  }, [authChecked, user, router]);

  if (!authChecked) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!user || (user.type !== "admin" && user.type !== "Admin")) {
    return null;
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
