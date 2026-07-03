"use client"
import { View, Text, TouchableOpacity, Image, ScrollView, StyleSheet, Alert } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation, useRoute } from "@react-navigation/native"

// Components
import { useTheme } from "../context/ThemeContext"
import { useChat } from "../context/ChatContext"
import { users } from "../data/mockData"

const UserProfileScreen = () => {
  const navigation = useNavigation()
  const route = useRoute()
  const { userId, name, avatar } = route.params
  const { getThemeColors } = useTheme()
  const { blockUser, clearChat } = useChat()

  const colors = getThemeColors()

  // Find user details from mock data
  const userDetails = users.find((user) => user.id === userId) || {
    id: userId,
    name: name,
    email: `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`,
    avatar: avatar,
    status: "Online",
    bio: "No bio available",
  }

  const handleBlockUser = () => {
    Alert.alert("Block User", "Are you sure you want to block this user?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Block",
        onPress: () => {
          blockUser(userId)
          navigation.navigate("Main")
        },
      },
    ])
  }

  const handleDeleteChat = () => {
    Alert.alert("Delete Chat", "Are you sure you want to delete this chat? This will clear all messages.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        onPress: () => {
          clearChat(userId)
          navigation.goBack()
        },
      },
    ])
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>User Profile</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.content}>
        {/* Profile Info */}
        <View style={styles.profileSection}>
          <Image source={{ uri: userDetails.avatar }} style={styles.avatar} />
          <Text style={[styles.name, { color: colors.text }]}>{userDetails.name}</Text>
          <Text style={[styles.email, { color: colors.textSecondary }]}>{userDetails.email}</Text>
          <View style={styles.idContainer}>
            <Text style={[styles.idLabel, { color: colors.textSecondary }]}>ID: </Text>
            <Text style={[styles.id, { color: colors.primary }]}>#{userDetails.id}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: colors.primary + "20" }]}>
            <View style={[styles.statusDot, { backgroundColor: colors.primary }]} />
            <Text style={[styles.statusText, { color: colors.primary }]}>{userDetails.status}</Text>
          </View>
        </View>

        {/* Bio */}
        <View style={[styles.bioSection, { backgroundColor: colors.bubble.other, borderColor: colors.border }]}>
          <Text style={[styles.bioTitle, { color: colors.text }]}>About</Text>
          <Text style={[styles.bioText, { color: colors.textSecondary }]}>{userDetails.bio}</Text>
        </View>

        {/* Actions */}
        <View style={styles.actionsSection}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: colors.bubble.other }]}
            onPress={handleBlockUser}
          >
            <Ionicons name="ban-outline" size={20} color="red" style={styles.actionIcon} />
            <Text style={[styles.actionText, { color: "red" }]}>Block User</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: colors.bubble.other, marginTop: 12 }]}
            onPress={handleDeleteChat}
          >
            <Ionicons name="trash-outline" size={20} color="red" style={styles.actionIcon} />
            <Text style={[styles.actionText, { color: "red" }]}>Delete Chat</Text>
          </TouchableOpacity>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  headerRight: {
    width: 24,
  },
  content: {
    flex: 1,
  },
  profileSection: {
    alignItems: "center",
    padding: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    marginBottom: 4,
  },
  idContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  idLabel: {
    fontSize: 14,
  },
  id: {
    fontSize: 14,
    fontWeight: "500",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "500",
  },
  bioSection: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  bioTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  bioText: {
    fontSize: 14,
    lineHeight: 20,
  },
  actionsSection: {
    padding: 16,
    marginBottom: 24,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
  },
  actionIcon: {
    marginRight: 12,
  },
  actionText: {
    fontSize: 16,
    fontWeight: "500",
  },
})

export default UserProfileScreen

