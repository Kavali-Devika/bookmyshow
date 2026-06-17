import { createContext } from "react";

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Always light mode — remove any stored dark preference
  if (typeof window !== "undefined") {
    document.documentElement.classList.remove("dark");
    localStorage.removeItem("bms-theme");
  }

  return (
    <ThemeContext.Provider value={{ theme: "light", toggleTheme: () => {} }}>
      {children}
    </ThemeContext.Provider>
  );
}
