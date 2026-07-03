import { View, Text, TouchableOpacity } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import tw from "twrnc"

const themes = [
  { id: "coffee", name: "Coffee ☕", color: "#6F4E37" },
  { id: "dark", name: "Dark 🌑", color: "#1F2937" },
  { id: "night", name: "Night 🌌", color: "#0F172A" },
  { id: "light", name: "Light ☀️", color: "#F9FAFB" },
  { id: "cupcake", name: "Cupcake 🧁", color: "#FAF7F5" },
  { id: "synthwave", name: "Synthwave 🎶", color: "#2D1B69" },
]

const ThemeSelector = ({ currentTheme, onSelectTheme }) => {
  return (
    <View style={tw`mt-4`}>
      {themes.map((theme) => (
        <TouchableOpacity
          key={theme.id}
          style={tw`flex-row items-center justify-between py-2 px-1 border-b border-gray-200 dark:border-gray-700`}
          onPress={() => onSelectTheme(theme.id)}
        >
          <View style={tw`flex-row items-center`}>
            <View style={[tw`w-5 h-5 rounded-full mr-3`, { backgroundColor: theme.color }]} />
            <Text style={tw`${currentTheme === "dark" ? "text-white" : "text-gray-800"}`}>{theme.name}</Text>
          </View>
          {currentTheme === theme.id && <Ionicons name="checkmark" size={20} color="#4CAF50" />}
        </TouchableOpacity>
      ))}
    </View>
  )
}

export default ThemeSelector

