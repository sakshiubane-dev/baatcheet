"use client"

import { useState, useEffect } from "react"
import { View, Text, TouchableOpacity, FlatList, TextInput, Image, StyleSheet } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"

// Components
import { useTheme } from "../context/ThemeContext"
import { useUser } from "../context/UserContext"
import ProfileModal from "../components/ProfileModal"

const FriendsScreen = () => {
  const navigation = useNavigation()
  const { getThemeColors } = useTheme()
  const { currentUser } = useUser()
  const [searchQuery, setSearchQuery] = useState("")
  const [showProfileModal, setShowProfileModal] = useState(false)
  
  // Mock data for friends and suggestions
  const [friends, setFriends] = useState([
    {
      id: "1",
      name: "Alex Johnson",
      avatar: "https://ui-avatars.com/api/?name=Alex+Johnson&background=random",
      status: "Active",
      online: true,
    },
    {
      id: "2",
      name: "Maya Patel",
      avatar: "https://ui-avatars.com/api/?name=Maya+Patel&background=random",
      status: "Last seen 2h ago",
      online: false,
    },
    {
      id: "3",
      name: "Sam Wilson",
      avatar: "https://ui-avatars.com/api/?name=Sam+Wilson&background=random",
      status: "Active",
      online: true,
    },
  ])
  
  const [suggestions, setSuggestions] = useState([
    {
      id: "4",
      name: "Taylor Swift",
      avatar: "https://ui-avatars.com/api/?name=Taylor+Swift&background=random",
      status: "Active",
      online: true,
    },
    {
      id: "5",
      name: "Jordan Lee",
      avatar: "https://ui-avatars.com/api/?name=Jordan+Lee&background=random",
      status: "Last seen 5h ago",
      online: false,
    },
  ])
  
  const [filteredFriends, setFilteredFriends] = useState(friends)
  const [filteredSuggestions, setFilteredSuggestions] = useState(suggestions)

  const colors = getThemeColors()

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredFriends(friends)
      setFilteredSuggestions(suggestions)
    } else {
      const query = searchQuery.toLowerCase()
      setFilteredFriends(
        friends.filter(friend => friend.name.toLowerCase().includes(query))
      )
      setFilteredSuggestions(
        suggestions.filter(suggestion => suggestion.name.toLowerCase().includes(query))
      )
    }
  }, [searchQuery, friends, suggestions])

  const toggleProfileModal = () => {
    setShowProfileModal(!showProfileModal)
  }
  
  const addFriend = (user) => {
    // Add to friends list
    setFriends([...friends, user])
    // Remove from suggestions
    setSuggestions(suggestions.filter(s => s.id !== user.id))
  }
  
  const removeFriend = (userId) => {
    // Remove from friends list
    setFriends(friends.filter(f => f.id !== userId))
  }
  
  const startChat = (user) => {
    // Navigate to chat with this user
    navigation.navigate("Chat", { 
      chatId: user.id, 
      name: user.name, 
      avatar: user.avatar 
    })
  }

  const renderFriendItem = ({ item }) => (
    <View style={[styles.userItem, { borderBottomColor: colors.border }]}>
      <TouchableOpacity 
        style={styles.userInfo}
        onPress={() => startChat(item)}
      >
        <View style={styles.avatarContainer}>
          <Image source={{ uri: item.avatar }} style={styles.avatar} />
          {item.online && (
            <View style={[styles.statusDot, { backgroundColor: "#4CAF50", borderColor: colors.bg }]} />
          )}
        </View>
        <View>
          <Text style={[styles.userName, { color: colors.text }]}>{item.name}</Text>
          <Text style={[styles.userStatus, { color: colors.textSecondary }]}>{item.status}</Text>
        </View>
      </TouchableOpacity>
      
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: colors.primary }]}
          onPress={() => startChat(item)}
        >
          <Ionicons name="chatbubble-outline" size={16} color="#FFFFFF" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: "#FF3B30" }]}
          onPress={() => removeFriend(item.id)}
        >
          <Ionicons name="person-remove-outline" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  )
  
  const renderSuggestionItem = ({ item }) => (
    <View style={[styles.userItem, { borderBottomColor: colors.border }]}>
      <View style={styles.userInfo}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        <View>
          <Text style={[styles.userName, { color: colors.text }]}>{item.name}</Text>
          <Text style={[styles.userStatus, { color: colors.textSecondary }]}>{item.status}</Text>
        </View>
      </View>
      
      <TouchableOpacity 
        style={[styles.addButton, { backgroundColor: colors.primary }]}
        onPress={() => addFriend(item)}
      >
        <Ionicons name="person-add-outline" size={16} color="#FFFFFF" style={styles.addIcon} />
        <Text style={styles.addButtonText}>Add</Text>
      </TouchableOpacity>
    </View>
  )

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
            placeholder="Search friends..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Content */}
      <FlatList
        data={[]}
        ListHeaderComponent={() => (
          <>
            {/* My Friends Section */}
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>My Friends</Text>
              <Text style={[styles.sectionCount, { color: colors.textSecondary }]}>{filteredFriends.length}</Text>
            </View>
            
            {filteredFriends.length > 0 ? (
              filteredFriends.map(friend => (
                <View key={friend.id}>
                  {renderFriendItem({ item: friend })}
                </View>
              ))
            ) : (
              <View style={styles.emptySection}>
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  {searchQuery ? "No friends match your search" : "You haven't added any friends yet"}
                </Text>
              </View>
            )}
            
            {/* Suggestions Section */}
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Suggestions</Text>
              <Text style={[styles.sectionCount, { color: colors.textSecondary }]}>{filteredSuggestions.length}</Text>
            </View>
            
            {filteredSuggestions.length > 0 ? (
              filteredSuggestions.map(suggestion => (
                <View key={suggestion.id}>
                  {renderSuggestionItem({ item: suggestion })}
                </View>
              ))
            ) : (
              <View style={styles.emptySection}>
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  {searchQuery ? "No suggestions match your search" : "No suggestions available"}
                </Text>
              </View>
            )}
          </>
        )}
        renderItem={() => null}
        style={styles.list}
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
  list: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  sectionCount: {
    fontSize: 14,
  },
  userItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatarContainer: {
    position: "relative",
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  statusDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
  },
  userName: {
    fontSize: 16,
    fontWeight: "600",
  },
  userStatus: {
    fontSize: 14,
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: "row",
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  addButton: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: "center",
  },
  addIcon: {
    marginRight: 4,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  emptySection: {
    padding: 20,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    textAlign: "center",
  },
})

export default FriendsScreen