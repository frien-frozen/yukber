import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    // Check localStorage first, then system preference
    const savedTheme = localStorage.getItem("yukber-theme") as Theme;
    if (savedTheme) return savedTheme;
    
    // Check system preference
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    
    return "light";
  });

  useEffect(() => {
    // Add smooth transition for theme changes
    const root = document.documentElement;
    root.style.transition = "background-color 0.3s ease, color 0.3s ease";
    
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    localStorage.setItem("yukber-theme", theme);
    
    // Remove transition after animation completes to avoid interference with other animations
    setTimeout(() => {
      root.style.transition = "";
    }, 300);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}