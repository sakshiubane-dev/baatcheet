"use client"

import { useState, useRef, useEffect } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Image,
  Animated,
  Alert,
  StyleSheet,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons, MaterialIcons } from "@expo/vector-icons"
import { useNavigation, useRoute } from "@react-navigation/native"
import * as ImagePicker from "expo-image-picker"
import * as DocumentPicker from "expo-document-picker"
import EmojiSelector from "react-native-emoji-selector"

// Components
import ChatBubble from "../components/ChatBubble"
import { useTheme } from "../context/ThemeContext"
import { useChat } from "../context/ChatContext"
import { useUser } from "../context/UserContext"

const ChatScreen = () => {
  const navigation = useNavigation()
  const route = useRoute()
  const { chatId, name, avatar } = route.params
  const { getThemeColors } = useTheme()
  const { messages, addMessage, clearUnreadCount, archiveChat, blockUser, clearChat } = useChat()
  const { currentUser } = useUser()

  const [message, setMessage] = useState("")
  const [chatMessages, setChatMessages] = useState([])
  const [showMenu, setShowMenu] = useState(false)
  const [showAttachMenu, setShowAttachMenu] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)

  const flatListRef = useRef(null)
  const menuAnimation = useRef(new Animated.Value(0)).current
  const attachMenuAnimation = useRef(new Animated.Value(0)).current

  const colors = getThemeColors()

  useEffect(() => {
    // Filter messages for this chat
    const filteredMessages = messages.filter((msg) => msg.chatId === chatId)
    setChatMessages(filteredMessages)

    // Clear unread count when opening chat
    clearUnreadCount(chatId)
  }, [chatId, messages])

  useEffect(() => {
    if (showMenu) {
      Animated.timing(menuAnimation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start()
    } else {
      Animated.timing(menuAnimation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start()
    }
  }, [showMenu, menuAnimation])

  useEffect(() => {
    if (showAttachMenu) {
      Animated.timing(attachMenuAnimation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start()
    } else {
      Animated.timing(attachMenuAnimation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start()
    }
  }, [showAttachMenu, attachMenuAnimation])

  const sendMessage = () => {
    if (message.trim() === "") return

    const newMessage = {
      id: Date.now().toString(),
      chatId,
      text: message,
      sender: "me",
      timestamp: new Date().toISOString(),
      type: "text",
    }

    addMessage(newMessage)
    setMessage("")

    // Scroll to bottom
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true })
    }, 100)
  }

  const toggleMenu = () => {
    setShowMenu(!showMenu)
    if (showAttachMenu) setShowAttachMenu(false)
    if (showEmojiPicker) setShowEmojiPicker(false)
  }

  const toggleAttachMenu = () => {
    setShowAttachMenu(!showAttachMenu)
    if (showMenu) setShowMenu(false)
    if (showEmojiPicker) setShowEmojiPicker(false)
  }

  const toggleEmojiPicker = () => {
    setShowEmojiPicker(!showEmojiPicker)
    if (showMenu) setShowMenu(false)
    if (showAttachMenu) setShowAttachMenu(false)
  }

  const handleMenuAction = (action) => {
    switch (action) {
      case "copy":
        // Copy username functionality
        Alert.alert("Copied", `Username ${name} copied to clipboard`)
        break
      case "archive":
        Alert.alert("Archive Chat", "Are you sure you want to archive this chat?", [
          { text: "Cancel", style: "cancel" },
          {
            text: "Archive",
            onPress: () => {
              archiveChat(chatId)
              navigation.goBack()
            },
          },
        ])
        break
      case "block":
        Alert.alert("Block User", "Are you sure you want to block this user?", [
          { text: "Cancel", style: "cancel" },
          {
            text: "Block",
            onPress: () => {
              blockUser(chatId)
              navigation.goBack()
            },
          },
        ])
        break
      case "clear":
        Alert.alert("Clear Chat", "Are you sure you want to clear all messages?", [
          { text: "Cancel", style: "cancel" },
          {
            text: "Clear",
            onPress: () => {
              clearChat(chatId)
            },
          },
        ])
        break
    }
    setShowMenu(false)
  }

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()

    if (status !== "granted") {
      Alert.alert("Permission needed", "Please grant permission to access your photos")
      return
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    })

    if (!result.canceled) {
      const newMessage = {
        id: Date.now().toString(),
        chatId,
        imageUrl: result.assets[0].uri,
        sender: "me",
        timestamp: new Date().toISOString(),
        type: "image",
      }

      addMessage(newMessage)

      // Scroll to bottom
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true })
      }, 100)
    }

    setShowAttachMenu(false)
  }

  const pickDocument = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "*/*",
      copyToCacheDirectory: true,
    })

    if (result.type === "success") {
      const newMessage = {
        id: Date.now().toString(),
        chatId,
        fileUrl: result.uri,
        fileName: result.name,
        fileSize: result.size,
        sender: "me",
        timestamp: new Date().toISOString(),
        type: "file",
      }

      addMessage(newMessage)

      // Scroll to bottom
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true })
      }, 100)
    }

    setShowAttachMenu(false)
  }

  const onEmojiSelected = (emoji) => {
    setMessage((prev) => prev + emoji)
  }

  const menuTranslateY = menuAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [-150, 0],
  })

  const menuOpacity = menuAnimation

  const attachMenuTranslateY = attachMenuAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [150, 0],
  })

  const attachMenuOpacity = attachMenuAnimation

  const navigateToUserProfile = () => {
    navigation.navigate("UserProfile", { userId: chatId, name, avatar })
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.userInfo} onPress={navigateToUserProfile}>
            <Image source={{ uri: avatar }} style={styles.avatar} />
            <View>
              <View style={styles.nameContainer}>
                <Text style={[styles.username, { color: colors.text }]}>{name}</Text>
                <Text style={[styles.userId, { color: colors.primary }]}>#{chatId}</Text>
              </View>
              <Text style={[styles.status, { color: colors.textSecondary }]}>Online</Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={toggleMenu}>
            <Ionicons name="ellipsis-vertical" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Dropdown Menu */}
      <Animated.View
        style={[
          styles.dropdownMenu,
          {
            opacity: menuOpacity,
            transform: [{ translateY: menuTranslateY }],
            backgroundColor: colors.bg,
            borderColor: colors.border,
          },
          showMenu ? {} : styles.hidden,
        ]}
      >
        <TouchableOpacity
          style={[styles.menuItem, { borderBottomColor: colors.border }]}
          onPress={() => handleMenuAction("copy")}
        >
          <MaterialIcons name="content-copy" size={20} color={colors.primary} />
          <Text style={[styles.menuText, { color: colors.text }]}>Copy Username</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.menuItem, { borderBottomColor: colors.border }]}
          onPress={() => handleMenuAction("archive")}
        >
          <MaterialIcons name="archive" size={20} color={colors.primary} />
          <Text style={[styles.menuText, { color: colors.text }]}>Archive Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.menuItem, { borderBottomColor: colors.border }]}
          onPress={() => handleMenuAction("block")}
        >
          <MaterialIcons name="block" size={20} color={colors.primary} />
          <Text style={[styles.menuText, { color: colors.text }]}>Block User</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => handleMenuAction("clear")}>
          <MaterialIcons name="clear-all" size={20} color={colors.primary} />
          <Text style={[styles.menuText, { color: colors.text }]}>Clear Chat</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={chatMessages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChatBubble message={item} colors={colors} />}
        contentContainerStyle={styles.messageList}
        onLayout={() => flatListRef.current?.scrollToEnd({ animated: false })}
      />

      {/* Attachment Menu */}
      <Animated.View
        style={[
          styles.attachMenu,
          {
            opacity: attachMenuOpacity,
            transform: [{ translateY: attachMenuTranslateY }],
            backgroundColor: colors.bg,
            borderColor: colors.border,
          },
          showAttachMenu ? {} : styles.hidden,
        ]}
      >
        <View style={styles.attachOptions}>
          <TouchableOpacity style={styles.attachOption} onPress={pickImage}>
            <View style={[styles.attachIcon, { backgroundColor: colors.bubble.other }]}>
              <Ionicons name="image" size={24} color={colors.primary} />
            </View>
            <Text style={[styles.attachText, { color: colors.text }]}>Image</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.attachOption} onPress={pickDocument}>
            <View style={[styles.attachIcon, { backgroundColor: colors.bubble.other }]}>
              <Ionicons name="document" size={24} color={colors.primary} />
            </View>
            <Text style={[styles.attachText, { color: colors.text }]}>Document</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.attachOption}
            onPress={() => {
              Alert.alert("Coming Soon", "This feature will be available soon!")
              setShowAttachMenu(false)
            }}
          >
            <View style={[styles.attachIcon, { backgroundColor: colors.bubble.other }]}>
              <Ionicons name="location" size={24} color={colors.primary} />
            </View>
            <Text style={[styles.attachText, { color: colors.text }]}>Location</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Input */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <View style={[styles.inputContainer, { borderTopColor: colors.border }]}>
          <TouchableOpacity style={styles.attachButton} onPress={toggleAttachMenu}>
            <Ionicons name="attach" size={24} color={colors.primary} />
          </TouchableOpacity>
          <TextInput
            style={[styles.input, { backgroundColor: colors.bubble.other, color: colors.text }]}
            placeholder="Type a message..."
            placeholderTextColor={colors.textSecondary}
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <TouchableOpacity style={styles.emojiButton} onPress={toggleEmojiPicker}>
            <Ionicons name="happy" size={24} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.sendButton, { backgroundColor: colors.primary }]} 
            onPress={sendMessage}
          >
            <Ionicons name="send" size={20} color="white" />
          </TouchableOpacity>
        </View>

        {showEmojiPicker && (
          <View style={[styles.emojiPicker, { backgroundColor: colors.bg }]}>
            <EmojiSelector
              onEmojiSelected={onEmojiSelected}
              showSearchBar={false}
              showTabs={true}
              showHistory={true}
              showSectionTitles={true}
              category={0}
              columns={8}
            />
          </View>
        )}
      </KeyboardAvoidingView>

      {/* Overlay when menu is open */}
      {(showMenu || showAttachMenu || showEmojiPicker) && (
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => {
            setShowMenu(false)
            setShowAttachMenu(false)
            setShowEmojiPicker(false)
          }}
        />
      )}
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
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  backButton: {
    marginRight: 12,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  username: {
    fontWeight: "bold",
    fontSize: 16,
  },
  userId: {
    fontSize: 12,
    marginLeft: 4,
  },
  status: {
    fontSize: 12,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  dropdownMenu: {
    position: "absolute",
    top: 70,
    right: 16,
    zIndex: 50,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    width: 200,
  },
  menuItem: {
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
  },
  menuText: {
    marginLeft: 8,
    fontSize: 14,
  },
  hidden: {
    display: "none",
  },
  messageList: {
    padding: 16,
  },
  attachMenu: {
    position: "absolute",
    bottom: 70,
    left: 0,
    right: 0,
    zIndex: 50,
    padding: 16,
    borderTopWidth: 1,
  },
  attachOptions: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  attachOption: {
    alignItems: "center",
  },
  attachIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  attachText: {
    fontSize: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderTopWidth: 1,
  },
  attachButton: {
    padding: 8,
    marginRight: 4,
  },
  input: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    maxHeight: 100,
  },
  emojiButton: {
    padding: 8,
    marginLeft: 4,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  emojiPicker: {
    height: 250,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 40,
    backgroundColor: "transparent",
  }
})

export default ChatScreen