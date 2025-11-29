import axios from "axios";
import { createContext, useState, ReactNode, useEffect } from "react";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";

// Base URL for the Java/Spring Boot backend.
// Matches the port configured in `sms/src/main/resources/application.properties`.
// For physical devices, use your machine's LAN IP address (found via: ipconfig)
const API_BASE_URL = "http://10.248.198.3:9099";

export interface UserContextType {
  user: any | null;
  authChecked: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: {
    email: string;
    password: string;
    name: string;
    type: string;
    mobileNumber?: string;
    gender?: string;
    dateOfBirth?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
}

export const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState<boolean>(false);
  const [user, setUser] = useState<any | null>(null);
  const [authChecked, setAuthChecked] = useState<boolean>(false);
  const router = useRouter();

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const response: any = await axios.post(
        `${API_BASE_URL}/users/sign-in`,
        {
          email: email,
          password: password,
        }
      );
      const userData = response.data.user || response.data;
      const token = response.data.token;
      
      setUser(userData);
      await SecureStore.setItemAsync("user", JSON.stringify(userData));
      if (token) {
        await SecureStore.setItemAsync("token", token);
      }
      
      // Redirect based on user type
      if (userData.type === "admin" || userData.type === "Admin") {
        router.replace("/(admin_dashboard)/admin_home");
      } else {
        router.replace("/(dashboard)/home");
      }
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || error.message || "Login failed";
      alert("Login Failed: " + errorMsg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: {
    email: string;
    password: string;
    name: string;
    type: string;
    mobileNumber?: string;
    gender?: string;
    dateOfBirth?: string;
  }) => {
    setLoading(true);
    try {
      const response: any = await axios.post(
        `${API_BASE_URL}/users/register`,
        userData
      );
      const registeredUser = response.data;
      setUser(registeredUser);
      await SecureStore.setItemAsync("user", JSON.stringify(registeredUser));
      
      // Auto-login after registration
      await login(userData.email, userData.password);
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || error.message || "Registration failed";
      alert("Registration Failed: " + errorMsg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const checkLogin = async () => {
    try {
      let result = await SecureStore.getItemAsync("user");
      if (result) {
        setUser(JSON.parse(result));
      } else {
        setUser(null);
      }
    } catch (error) {
      console.log("Error during app load:", error);
      setUser(null);
    } finally {
      setAuthChecked(true);
    }
  };

  const logout = async () => {
    try {
      await SecureStore.deleteItemAsync("user");
      await SecureStore.deleteItemAsync("token");
      setUser(null);
      router.replace("/(auth)/login");
    } catch (error) {
      console.log("Error during logout:", error);
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        authChecked,
        loading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
