import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import * as SecureStore from "expo-secure-store";

export interface User {
  id: string;
  name?: string;
  email: string;
  mobileNumber?: string;
  type: string;
  gender?: string;
  dateOfBirth?: string;
}

interface UserState {
  user: User | null;
  token: string | null;
  authChecked: boolean;
}

const initialState: UserState = {
  user: null,
  token: null,
  authChecked: false,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      SecureStore.setItemAsync("user", JSON.stringify(action.payload.user));
      SecureStore.setItemAsync("token", action.payload.token);
    },
    clearUser: (state) => {
      state.user = null;
      state.token = null;
      SecureStore.deleteItemAsync("user");
      SecureStore.deleteItemAsync("token");
    },
    setAuthChecked: (state, action: PayloadAction<boolean>) => {
      state.authChecked = action.payload;
    },
    initializeUser: (state, action: PayloadAction<{ user: User | null; token: string | null }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.authChecked = true;
    },
  },
});

export const { setUser, clearUser, setAuthChecked, initializeUser } = userSlice.actions;
export default userSlice.reducer;

