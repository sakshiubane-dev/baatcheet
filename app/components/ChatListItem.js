import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native"
import { Ionicons } from "@expo/vector-icons"

const ChatListItem = ({ chat, onPress, onUnarchive, isArchived = false, colors }) => {
  // Format timestamp
  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()

    // If today, show time
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }

    // If this week, show day name
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24))
    if (diffDays < 7) {
      return date.toLocaleDateString([], { weekday: "short" })
    }

    // Otherwise show date
    return date.toLocaleDateString([], { month: "short", day: "numeric" })
  }

  // Check if user is typing
  const isTyping = chat.isTyping

  return (
    <TouchableOpacity
      style={[styles.container, { borderBottomColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.avatarContainer}>
        <Image source={{ uri: chat.avatar }} style={styles.avatar} />
        {chat.online && !isArchived && (
          <View style={[styles.onlineIndicator, { backgroundColor: colors.primary, borderColor: colors.bg }]} />
        )}
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.topRow}>
          <View style={styles.nameContainer}>
            <Text style={[styles.name, { color: colors.text }]}>{chat.name}</Text>
            {chat.id && <Text style={[styles.userId, { color: colors.primary }]}>#{chat.id}</Text>}
          </View>
          <Text style={[styles.time, { color: colors.textSecondary }]}>{formatTime(chat.timestamp)}</Text>
        </View>

        <View style={styles.bottomRow}>
          {isTyping ? (
            <Text style={[styles.typingText, { color: colors.primary }]}>{chat.name} is typing...</Text>
          ) : (
            <Text style={[styles.lastMessage, { color: colors.textSecondary }]} numberOfLines={1} ellipsizeMode="tail">
              {chat.lastMessageType === "voice" ? (
                <View style={styles.voiceMessage}>
                  <Ionicons name="mic" size={14} color={colors.textSecondary} />
                  <Text style={{ color: colors.textSecondary }}> Voice message</Text>
                </View>
              ) : chat.lastMessageType === "image" ? (
                <View style={styles.voiceMessage}>
                  <Ionicons name="image" size={14} color={colors.textSecondary} />
                  <Text style={{ color: colors.textSecondary }}> Image</Text>
                </View>
              ) : chat.lastMessageType === "file" ? (
                <View style={styles.voiceMessage}>
                  <Ionicons name="document" size={14} color={colors.textSecondary} />
                  <Text style={{ color: colors.textSecondary }}> File</Text>
                </View>
              ) : (
                chat.lastMessage
              )}
            </Text>
          )}

          <View style={styles.indicators}>
            {isArchived && (
              <TouchableOpacity
                style={[styles.unarchiveButton, { backgroundColor: colors.primary + "20" }]}
                onPress={() => onUnarchive && onUnarchive()}
              >
                <Ionicons name="arrow-up" size={14} color={colors.primary} />
              </TouchableOpacity>
            )}

            {chat.unreadCount > 0 && !isArchived && (
              <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.unreadCount}>{chat.unreadCount}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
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
  onlineIndicator: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  contentContainer: {
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
  },
  userId: {
    fontSize: 12,
    marginLeft: 4,
  },
  time: {
    fontSize: 12,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  lastMessage: {
    flex: 1,
    fontSize: 14,
  },
  typingText: {
    fontStyle: "italic",
    fontSize: 14,
  },
  voiceMessage: {
    flexDirection: "row",
    alignItems: "center",
  },
  indicators: {
    flexDirection: "row",
    alignItems: "center",
  },
  unreadBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  unreadCount: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  unarchiveButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
})

export default ChatListItem

