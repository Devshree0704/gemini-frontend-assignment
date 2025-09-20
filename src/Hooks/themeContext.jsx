import { createContext, useState, useEffect } from "react";

export const themeContext = createContext();

const ThemeContextProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;

    root.classList.toggle("dark");
  }, [isDarkMode]);

  return (
    <themeContext.Provider value={{ isDarkMode, setIsDarkMode }}>
      {children}
    </themeContext.Provider>
  );
};

export default ThemeContextProvider;
