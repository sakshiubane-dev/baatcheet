import { createContext, useContext, useState, useEffect } from "react"
import { useColorScheme } from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"

const ThemeContext = createContext()

export const themes = {
  light: {
    name: "Light",
    emoji: "☀️",
    colors: {
      bg: "#FFFFFF",
      text: "#1F2937",
      textSecondary: "#6B7280",
      primary: "#6366F1",
      secondary: "#4F46E5",
      border: "#E5E7EB",
      cardBg: "#F9FAFB",
      danger: "#EF4444",
      success: "#10B981",
      warning: "#F59E0B",
      bubble: {
        me: "#6366F1",
        other: "#F3F4F6",
        meText: "#FFFFFF",
        otherText: "#1F2937",
      },
    },
  },
  dark: {
    name: "Dark",
    emoji: "🌙",
    colors: {
      bg: "#1F2937",
      text: "#F9FAFB",
      textSecondary: "#9CA3AF",
      primary: "#6366F1",
      secondary: "#4F46E5",
      border: "#374151",
      cardBg: "#111827",
      danger: "#EF4444",
      success: "#10B981",
      warning: "#F59E0B",
      bubble: {
        me: "#6366F1",
        other: "#374151",
        meText: "#FFFFFF",
        otherText: "#F9FAFB",
      },
    },
  },
  coffee: {
    name: "Coffee",
    emoji: "☕",
    colors: {
      bg: "#2C2418",
      text: "#E8D6C0",
      textSecondary: "#B69F7E",
      primary: "#FF9500",
      secondary: "#D97706",
      border: "#483C2C",
      cardBg: "#211C14",
      danger: "#EF4444",
      success: "#10B981",
      warning: "#F59E0B",
      bubble: {
        me: "#FF9500",
        other: "#483C2C",
        meText: "#FFFFFF",
        otherText: "#E8D6C0",
      },
    },
  },
  cupcake: {
    name: "Cupcake",
    emoji: "🧁",
    colors: {
      bg: "#FAF7F5",
      text: "#291334",
      textSecondary: "#6E6A75",
      primary: "#D85893",
      secondary: "#BD4F83",
      border: "#E8E3E0",
      cardBg: "#FFFFFF",
      danger: "#EF4444",
      success: "#10B981",
      warning: "#F59E0B",
      bubble: {
        me: "#D85893",
        other: "#F0E9E7",
        meText: "#FFFFFF",
        otherText: "#291334",
      },
    },
  },
  synthwave: {
    name: "Synthwave",
    emoji: "🌆",
    colors: {
      bg: "#2D1B69",
      text: "#F9FAFB",
      textSecondary: "#CEC9F2",
      primary: "#FF54B0",
      secondary: "#F43F5E",
      border: "#4C3399",
      cardBg: "#1A103F",
      danger: "#EF4444",
      success: "#10B981",
      warning: "#F59E0B",
      bubble: {
        me: "#FF54B0",
        other: "#4C3399",
        meText: "#FFFFFF",
        otherText: "#F9FAFB",
      },
    },
  },
  retro: {
    name: "Retro",
    emoji: "🕹️",
    colors: {
      bg: "#171212",
      text: "#E4D8B4",
      textSecondary: "#A69F88",
      primary: "#FFA94D",
      secondary: "#F08C00",
      border: "#2C2320",
      cardBg: "#0F0C0C",
      danger: "#EF4444",
      success: "#10B981",
      warning: "#F59E0B",
      bubble: {
        me: "#FFA94D",
        other: "#2C2320",
        meText: "#171212",
        otherText: "#E4D8B4",
      },
    },
  },
}

export const ThemeProvider = ({ children }) => {
  const deviceTheme = useColorScheme()
  const [theme, setTheme] = useState("dark") // Default to dark theme
  
  // Load saved theme on startup
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("theme")
        if (savedTheme) {
          setTheme(savedTheme)
        } else if (deviceTheme) {
          // If no saved theme, use device theme
          setTheme(deviceTheme === "dark" ? "dark" : "light")
        }
      } catch (error) {
        console.error("Failed to load theme:", error)
      }
    }
    
    loadTheme()
  }, [deviceTheme])
  
  // Save theme when it changes
  useEffect(() => {
    const saveTheme = async () => {
      try {
        await AsyncStorage.setItem("theme", theme)
      } catch (error) {
        console.error("Failed to save theme:", error)
      }
    }
    
    saveTheme()
  }, [theme])
  
  const getThemeColors = () => {
    return themes[theme]?.colors || themes.dark.colors
  }
  
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === "dark" ? "light" : "dark")
  }
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme, getThemeColors, toggleTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)