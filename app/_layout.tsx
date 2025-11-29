import { StyleSheet } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { smsStore } from "../store/store";

const _layout = () => {
  return (
    <Provider store={smsStore}>
      <Stack>
        <Stack.Screen name="_splash" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
        <Stack.Screen name="(admin_dashboard)" options={{ headerShown: false }} />
      </Stack>
    </Provider>
  );
};

export default _layout;

const styles = StyleSheet.create({
  rootLayout: {
    flex: 1,
    alignContent: "center",
    alignItems: "center",
  },
  myText: {
    fontWeight: "600",
    fontSize: 40,
  },
});
