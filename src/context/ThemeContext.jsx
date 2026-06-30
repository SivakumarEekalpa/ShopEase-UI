import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const useTheme = () => {
  return useContext(ThemeContext);
};

export const ThemeProvider = ({ children }) => {

  // Safe initialization
  const [darkMode, setDarkMode] = useState(() => {

    const savedTheme = localStorage.getItem("theme");

    // if no value exists
    if (!savedTheme) return false;

    // support both old and new values
    if (savedTheme === "dark") return true;
    if (savedTheme === "light") return false;

    try {
      return JSON.parse(savedTheme);
    } catch (error) {
      console.error("Invalid theme value:", savedTheme);

      localStorage.removeItem("theme");

      return false;
    }
  });

  useEffect(() => {

    if (darkMode) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");

      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");

      localStorage.setItem("theme", "light");
    }

  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};