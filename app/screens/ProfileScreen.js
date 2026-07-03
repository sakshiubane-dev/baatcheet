import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"

// Components
import { useTheme } from "../context/ThemeContext"
import { useUser } from "../context/UserContext"

const ProfileScreen = () => {
  const navigation = useNavigation()
  const { getThemeColors, toggleTheme, currentTheme } = useTheme()
  const { currentUser, updateUser, logout } = useUser()

  const colors = getThemeColors()

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Profile</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Profile Info */}
        <View style={styles.profileSection}>
          <Image source={{ uri: currentUser.avatar }} style={styles.avatar} />
          <Text style={[styles.username, { color: colors.text }]}>{currentUser.name}</Text>
          <Text style={[styles.userId, { color: colors.primary }]}>#{currentUser.id}</Text>
          <Text style={[styles.bio, { color: colors.textSecondary }]}>{currentUser.bio || "No bio yet"}</Text>
        </View>

        {/* Settings */}
        <View style={[styles.settingsSection, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Settings</Text>

          {/* Theme Toggle */}
          <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
            <View style={styles.settingLeft}>
              <Ionicons name={currentTheme === "dark" ? "moon" : "sunny"} size={24} color={colors.primary} />
              <Text style={[styles.settingText, { color: colors.text }]}>
                {currentTheme === "dark" ? "Dark Mode" : "Light Mode"}
              </Text>
            </View>
            <TouchableOpacity onPress={toggleTheme} style={styles.toggleButton}>
              <View
                style={[
                  styles.toggleTrack,
                  { backgroundColor: currentTheme === "dark" ? colors.primary : colors.textSecondary + "50" },
                ]}
              >
                <View
                  style={[
                    styles.toggleThumb,
                    {
                      backgroundColor: colors.bg,
                      transform: [{ translateX: currentTheme === "dark" ? 20 : 0 }],
                    },
                  ]}
                />
              </View>
            </TouchableOpacity>
          </View>

          {/* Notifications */}
          <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
            <View style={styles.settingLeft}>
              <Ionicons name="notifications" size={24} color={colors.primary} />
              <Text style={[styles.settingText, { color: colors.text }]}>Notifications</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
          </View>

          {/* Privacy */}
          <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
            <View style={styles.settingLeft}>
              <Ionicons name="lock-closed" size={24} color={colors.primary} />
              <Text style={[styles.settingText, { color: colors.text }]}>Privacy</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
          </View>

          {/* About */}
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="information-circle" size={24} color={colors.primary} />
              <Text style={[styles.settingText, { color: colors.text }]}>About BaatCheet</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={[styles.logoutButton, { backgroundColor: colors.danger }]}
          onPress={() => {
            logout()
            navigation.reset({
              index: 0,
              routes: [{ name: "Login" }],
            })
          }}
        >
          <Ionicons name="log-out" size={20} color="white" style={styles.logoutIcon} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <Text style={[styles.versionText, { color: colors.textSecondary }]}>BaatCheet v1.0.0</Text>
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
    padding: 16,
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  username: {
    fontSize: 24,
    fontWeight: "bold",
  },
  userId: {
    fontSize: 16,
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    textAlign: "center",
  },
  settingsSection: {
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
    overflow: "hidden",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    padding: 16,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingText: {
    fontSize: 16,
    marginLeft: 12,
  },
  toggleButton: {
    padding: 4,
  },
  toggleTrack: {
    width: 50,
    height: 30,
    borderRadius: 15,
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  toggleThumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  logoutButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  logoutIcon: {
    marginRight: 8,
  },
  logoutText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  versionText: {
    textAlign: "center",
    fontSize: 12,
    marginBottom: 16,
  },
})

export default ProfileScreen