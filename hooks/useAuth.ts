import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { setUser, clearUser } from "../store/userSlice";
import api from "../services/api";
import { useRouter } from "expo-router";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { user, token } = useSelector((state: RootState) => state.user);

  const login = async (email: string, password: string) => {
    try {
      const response = await api.post("/users/sign-in", { email, password }, {
        timeout: 10000, // 10 seconds for login
      });
      const { token: jwtToken, user: userData } = response.data;
      
      dispatch(setUser({ user: userData, token: jwtToken }));
      
      // Redirect based on user type
      if (userData.type === "admin" || userData.type === "Admin") {
        router.replace("/(admin_dashboard)/admin_home");
      } else {
        router.replace("/(dashboard)/home");
      }
    } catch (error: any) {
      if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
        throw new Error("Login request timed out. Please try again.");
      }
      throw new Error(error.response?.data?.message || "Login failed");
    }
  };

  const register = async (userData: {
    email: string;
    password: string;
    name: string;
    type: string;
    gender?: string;
    dateOfBirth?: string;
    mobileNumber?: string;
  }) => {
    try {
      // Registration with timeout
      const response = await api.post("/users/register", userData, {
        timeout: 15000, // 15 seconds for registration (includes DB operations)
      });
      const registeredUser = response.data;
      
      // After registration, automatically login (with shorter timeout)
      await login(userData.email, userData.password);
    } catch (error: any) {
      if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
        throw new Error("Request timed out. The server may be slow or not responding. Please try again.");
      } else if (error.code === 'ECONNREFUSED' || error.message?.includes('Network Error') || error.message?.includes('Failed to fetch')) {
        throw new Error("Cannot connect to server. Please ensure the backend is running on port 9099.");
      } else if (error.response?.status === 400) {
        throw new Error(error.response?.data?.message || "Invalid registration data. Email or mobile may already exist.");
      } else if (error.response?.status === 500) {
        throw new Error("Server error. Please try again later.");
      } else {
        throw new Error(error.response?.data?.message || error.message || "Registration failed. Please check your connection.");
      }
    }
  };

  const logout = async () => {
    dispatch(clearUser());
    router.replace("/(auth)/login");
  };

  const updateUser = async (userData: {
    name?: string;
    email?: string;
    mobileNumber?: string;
    gender?: string;
    dateOfBirth?: string;
  }) => {
    try {
      const response = await api.put("/users/me", userData);
      dispatch(setUser({ user: response.data, token: token! }));
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Update failed");
    }
  };

  return {
    user,
    token,
    isAuthenticated: !!user && !!token,
    login,
    register,
    logout,
    updateUser,
  };
};

