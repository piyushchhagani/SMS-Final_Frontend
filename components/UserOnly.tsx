import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import { useRouter } from "expo-router";
import { useEffect, ReactNode } from "react";
import { ActivityIndicator, View, StyleSheet } from "react-native";

export default function UserOnly({ children }: { children: ReactNode }) {
  const { user, authChecked } = useSelector((state: RootState) => state.user);
  const router = useRouter();

  useEffect(() => {
    if (authChecked && !user) {
      router.replace("/(auth)/login");
    }
  }, [authChecked, user, router]);

  if (!authChecked) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!user) {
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
