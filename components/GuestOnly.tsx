import { StyleSheet, Text, View, ActivityIndicator } from "react-native";
import React, { ReactNode, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import { useRouter } from "expo-router";

const GuestOnly = ({ children }: { children: ReactNode }) => {
  const { user, authChecked } = useSelector((state: RootState) => state.user);
  const router = useRouter();
  
  useEffect(() => {
    if (authChecked && user != null) {
      if (user.type === "admin" || user.type === "Admin") {
        router.replace("/(admin_dashboard)/admin_home");
      } else {
        router.replace("/(dashboard)/home");
      }
    }
  }, [user, authChecked, router]);

  if (!authChecked) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
        <Text>Loading...</Text>
      </View>
    );
  }
  
  if (user) {
    return null; // Will redirect via useEffect
  }
  
  return <>{children}</>;
};

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default GuestOnly;
