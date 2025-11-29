import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { toggleTheme, setTheme } from "../store/themeSlice";
import { useColorScheme } from "react-native";

export const useTheme = () => {
  const dispatch = useDispatch<AppDispatch>();
  const theme = useSelector((state: RootState) => state.theme.theme);
  const systemColorScheme = useColorScheme();

  const toggle = () => {
    dispatch(toggleTheme());
  };

  const set = (newTheme: "light" | "dark") => {
    dispatch(setTheme(newTheme));
  };

  const colors = theme === "dark" 
    ? {
        background: "#121212",
        surface: "#1E1E1E",
        text: "#FFFFFF",
        textSecondary: "#B0B0B0",
        primary: "#BB86FC",
        border: "#333333",
      }
    : {
        background: "#FFFFFF",
        surface: "#F5F5F5",
        text: "#000000",
        textSecondary: "#666666",
        primary: "#6200EE",
        border: "#E0E0E0",
      };

  return {
    theme,
    colors,
    toggle,
    set,
    isDark: theme === "dark",
  };
};

