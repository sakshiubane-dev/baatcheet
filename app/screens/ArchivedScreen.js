"use client"

import { useState, useEffect } from "react"
import { View, Text, FlatList, TextInput, StyleSheet, TouchableOpacity } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"

// Components
import ChatListItem from "../components/ChatListItem"
import { useTheme } from "../context/ThemeContext"
import { useChat } from "../context/ChatContext"
import { useUser } from "../context/UserContext"
import ProfileModal from "../components/ProfileModal"

const ArchivedScreen = () => {
  const navigation = useNavigation()
  const { getThemeColors } = useTheme()
  const { archivedChats, blockedUsers, unarchiveChat } = useChat()
  const { currentUser } = useUser()
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredItems, setFilteredItems] = useState([])
  const [showProfileModal, setShowProfileModal] = useState(false)

  const colors = getThemeColors()

  useEffect(() => {
    let filtered = archivedChats.filter((chat) => !blockedUsers.includes(chat.id))

    if (searchQuery.trim() !== "") {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.lastMessage.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    setFilteredItems(filtered)
  }, [searchQuery, archivedChats, blockedUsers])

  const navigateToChat = (chatId, name, avatar) => {
    navigation.navigate("Chat", { chatId, name, avatar })
  }

  const toggleProfileModal = () => {
    setShowProfileModal(!showProfileModal)
  }

  const handleUnarchive = (chatId) => {
    unarchiveChat(chatId)
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={[styles.logoText, { color: colors.primary }]}>BaatCheet</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: colors.bg, borderColor: colors.border }]}
            onPress={toggleProfileModal}
          >
            <Ionicons name="person" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: colors.bg, borderColor: colors.border }]}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search archived chats..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Archived Chats List */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ChatListItem
            chat={item}
            onPress={() => navigateToChat(item.id, item.name, item.avatar)}
            onUnarchive={() => handleUnarchive(item.id)}
            isArchived={true}
            colors={colors}
          />
        )}
        style={styles.chatList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="archive-outline" size={50} color={colors.primary} style={styles.emptyIcon} />
            <Text style={[styles.emptyText, { color: colors.text }]}>No archived chats</Text>
            <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>Archived chats will appear here</Text>
          </View>
        }
      />

      {/* Profile Modal */}
      <ProfileModal visible={showProfileModal} onClose={toggleProfileModal} user={currentUser} colors={colors} />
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
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  logoContainer: {
    flex: 1,
  },
  logoText: {
    fontSize: 22,
    fontWeight: "bold",
  },
  headerRight: {
    flexDirection: "row",
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
    borderWidth: 1,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
  },
  chatList: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    marginTop: 50,
  },
  emptyIcon: {
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
  },
})

export default ArchivedScreen