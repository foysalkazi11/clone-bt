"use client";
import { createContext, useState, useEffect, useContext } from "react";

type TTheme = "light" | "dark";
interface IThemeContext {
  theme: TTheme;
  toggleTheme: () => void;
}
const ThemeContext = createContext<IThemeContext>({
  theme: "light",
  toggleTheme: () => {},
});

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setTheme] = useState<TTheme>("light");
  // Load theme from localStorage when component mounts
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as TTheme;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    console.log(newTheme);
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;

export const useTheme = () => {
  return useContext(ThemeContext);
};
