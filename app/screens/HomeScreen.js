"use client"

import { useState, useEffect, useCallback } from "react"
import { View, Text, TouchableOpacity, FlatList, TextInput, StyleSheet, Animated } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"

// Components
import ChatListItem from "../components/ChatListItem"
import { useTheme } from "../context/ThemeContext"
import { useUser } from "../context/UserContext"
import { useChat } from "../context/ChatContext"
import ProfileModal from "../components/ProfileModal"
import FilterBar from "../components/FilterBar"
import NewChatScreen from "../screens/NewChatScreen"

const HomeScreen = () => {
  const navigation = useNavigation()
  const { getThemeColors } = useTheme()
  const { currentUser, isAuthenticated } = useUser()
  const { chats, blockedUsers, addChat } = useChat()
  const [searchQuery, setSearchQuery] = useState("")
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [filter, setFilter] = useState("all")
  const [showNewChatScreen, setShowNewChatScreen] = useState(false)
  const fadeAnim = useState(new Animated.Value(0))[0]

  const colors = getThemeColors()

  useEffect(() => {
    if (!isAuthenticated) {
      navigation.reset({ index: 0, routes: [{ name: "Login" }] })
    }
  }, [isAuthenticated])

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start()
  }, [])

  const filteredItems = useCallback(() => {
    let filtered = chats.filter((chat) => !blockedUsers.includes(chat.id))

    if (filter === "read") {
      filtered = filtered.filter((chat) => chat.unreadCount === 0)
    } else if (filter === "unread") {
      filtered = filtered.filter((chat) => chat.unreadCount > 0)
    }

    if (searchQuery.trim() !== "") {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (item.lastMessage && item.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    return filtered
  }, [searchQuery, chats, blockedUsers, filter])

  const navigateToChat = useCallback((chatId, name, avatar) => {
    navigation.navigate("Chat", { chatId, name, avatar })
  }, [navigation])

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={styles.header}>
        <Text style={[styles.logoText, { color: colors.primary }]}>BaatCheet</Text>
        <TouchableOpacity
          style={[styles.iconButton, { borderColor: colors.border }]}
          onPress={() => setShowProfileModal(true)}
        >
          <Ionicons name="person" size={20} color={colors.text} />
        </TouchableOpacity>
      </View>

      <FilterBar filter={filter} setFilter={setFilter} colors={colors} />

      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { borderColor: colors.border }]}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search messages..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
        <FlatList
          data={filteredItems()}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ChatListItem chat={item} onPress={() => navigateToChat(item.id, item.name, item.avatar)} colors={colors} />
          )}
          style={styles.chatList}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="chatbubble-ellipses-outline" size={50} color={colors.primary} />
              <Text style={[styles.emptyText, { color: colors.text }]}>
                {filter === "read"
                  ? "No read messages"
                  : filter === "unread"
                  ? "No unread messages"
                  : "No messages yet"}
              </Text>
              <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>Start a conversation now!</Text>
            </View>
          }
        />
      </Animated.View>

      <TouchableOpacity
        style={[styles.addButton, { backgroundColor: colors.primary }]}
        onPress={() => setShowNewChatScreen(true)}
      >
        <Ionicons name="add" size={24} color="white" />
      </TouchableOpacity>

      <ProfileModal visible={showProfileModal} onClose={() => setShowProfileModal(false)} user={currentUser} colors={colors} />
      <NewChatScreen visible={showNewChatScreen} onClose={() => setShowNewChatScreen(false)} onSubmit={(userData) => {
        const newChat = {
          id: Date.now().toString(),
          name: userData.username,
          avatar: `https://ui-avatars.com/api/?name=${userData.username}&background=random`,
          lastMessage: "",
          timestamp: new Date().toISOString(),
          unreadCount: 0,
          isGroup: false,
        }
        addChat(newChat)
        setShowNewChatScreen(false)
        setTimeout(() => navigateToChat(newChat.id, newChat.name, newChat.avatar), 300)
      }} colors={colors} />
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
  logoText: {
    fontSize: 22,
    fontWeight: "bold",
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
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
    marginLeft: 10,
    fontSize: 16,
  },
  chatList: {
    flex: 1,
    paddingHorizontal: 8,
  },
  emptyContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
  },
  emptySubtext: {
    fontSize: 14,
    marginTop: 5,
  },
  addButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
})

export default HomeScreen
