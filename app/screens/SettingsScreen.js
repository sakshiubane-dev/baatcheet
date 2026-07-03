import { useState } from "react"
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  Switch 
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"

import { useTheme } from "../context/ThemeContext"

const SettingsScreen = () => {
  const navigation = useNavigation()
  const { theme, setTheme, getThemeColors } = useTheme()
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [readReceiptsEnabled, setReadReceiptsEnabled] = useState(true)
  const [showThemeOptions, setShowThemeOptions] = useState(false)
  
  const colors = getThemeColors()
  
  const themes = [
    { id: "light", name: "Light", emoji: "☀️" },
    { id: "dark", name: "Dark", emoji: "🌙" },
    { id: "coffee", name: "Coffee", emoji: "☕" },
    { id: "cupcake", name: "Cupcake", emoji: "🧁" },
    { id: "synthwave", name: "Synthwave", emoji: "🌆" },
    { id: "retro", name: "Retro", emoji: "🕹️" },
  ]

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.content}>
        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>
          
          <TouchableOpacity 
            style={[styles.settingItem, { borderBottomColor: colors.border }]}
            onPress={() => setShowThemeOptions(!showThemeOptions)}
          >
            <View style={styles.settingLeft}>
              <Ionicons name="color-palette-outline" size={24} color={colors.primary} />
              <View style={styles.settingTextContainer}>
                <Text style={[styles.settingText, { color: colors.text }]}>Theme</Text>
                <Text style={[styles.settingSubtext, { color: colors.textSecondary }]}>
                  {themes.find(t => t.id === theme)?.name || "Default"}
                </Text>
              </View>
            </View>
            <Ionicons 
              name={showThemeOptions ? "chevron-up" : "chevron-down"} 
              size={20} 
              color={colors.textSecondary} 
            />
          </TouchableOpacity>
          
          {showThemeOptions && (
            <View style={styles.themeOptions}>
              {themes.map((themeOption) => (
                <TouchableOpacity
                  key={themeOption.id}
                  style={[
                    styles.themeOption,
                    theme === themeOption.id && [styles.selectedTheme, { borderColor: colors.primary }]
                  ]}
                  onPress={() => setTheme(themeOption.id)}
                >
                  <Text style={styles.themeEmoji}>{themeOption.emoji}</Text>
                  <Text style={[styles.themeName, { color: colors.text }]}>{themeOption.name}</Text>
                  {theme === themeOption.id && (
                    <Ionicons name="checkmark-circle" size={18} color={colors.primary} style={styles.checkIcon} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Notifications</Text>
          
          <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
            <View style={styles.settingLeft}>
              <Ionicons name="notifications-outline" size={24} color={colors.primary} />
              <Text style={[styles.settingText, { color: colors.text }]}>Push Notifications</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: "#767577", true: colors.primary }}
              thumbColor="#f4f3f4"
            />
          </View>
          
          <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
            <View style={styles.settingLeft}>
              <Ionicons name="volume-medium-outline" size={24} color={colors.primary} />
              <Text style={[styles.settingText, { color: colors.text }]}>Sound</Text>
            </View>
            <Switch
              value={true}
              trackColor={{ false: "#767577", true: colors.primary }}
              thumbColor="#f4f3f4"
            />
          </View>
        </View>

        {/* Privacy Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Privacy</Text>
          
          <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
            <View style={styles.settingLeft}>
              <Ionicons name="checkmark-done-outline" size={24} color={colors.primary} />
              <Text style={[styles.settingText, { color: colors.text }]}>Read Receipts</Text>
            </View>
            <Switch
              value={readReceiptsEnabled}
              onValueChange={setReadReceiptsEnabled}
              trackColor={{ false: "#767577", true: colors.primary }}
              thumbColor="#f4f3f4"
            />
          </View>
          
          <TouchableOpacity style={[styles.settingItem, { borderBottomColor: colors.border }]}>
            <View style={styles.settingLeft}>
              <Ionicons name="lock-closed-outline" size={24} color={colors.primary} />
              <Text style={[styles.settingText, { color: colors.text }]}>Blocked Users</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>
          
          <TouchableOpacity style={[styles.settingItem, { borderBottomColor: colors.border }]}>
            <View style={styles.settingLeft}>
              <Ionicons name="information-circle-outline" size={24} color={colors.primary} />
              <Text style={[styles.settingText, { color: colors.text }]}>About BaatCheet</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="help-circle-outline" size={24} color={colors.primary} />
              <Text style={[styles.settingText, { color: colors.text }]}>Help</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <View style={styles.versionContainer}>
          <Text style={[styles.versionText, { color: colors.textSecondary }]}>BaatCheet v1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 40,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  headerRight: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingTextContainer: {
    marginLeft: 12,
  },
  settingText: {
    fontSize: 16,
    marginLeft: 12,
  },
  settingSubtext: {
    fontSize: 12,
    marginLeft: 12,
  },
  themeOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  themeOption: {
    width: "30%",
    margin: "1.5%",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
    position: "relative",
  },
  selectedTheme: {
    borderWidth: 2,
  },
  themeEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  themeName: {
    fontSize: 12,
    textAlign: "center",
  },
  checkIcon: {
    position: "absolute",
    top: 4,
    right: 4,
  },
  versionContainer: {
    padding: 24,
    alignItems: "center",
  },
  versionText: {
    fontSize: 12,
  }
})

export default SettingsScreen