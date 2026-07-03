"use client"

import { createContext, useState, useContext } from "react"
import {
  chats as initialChats,
  archivedChats as initialArchivedChats,
  messages as initialMessages,
} from "../data/mockData"

const ChatContext = createContext()

export const ChatProvider = ({ children }) => {
  const [chats, setChats] = useState(initialChats)
  const [archivedChats, setArchivedChats] = useState(initialArchivedChats)
  const [messages, setMessages] = useState(initialMessages)
  const [blockedUsers, setBlockedUsers] = useState([])

  const addMessage = (message) => {
    setMessages([...messages, message])

    // Update last message in chat
    const updatedChats = chats.map((chat) => {
      if (chat.id === message.chatId) {
        return {
          ...chat,
          lastMessage:
            message.type === "text"
              ? message.text
              : message.type === "image"
                ? "Image"
                : message.type === "file"
                  ? "File"
                  : message.type === "audio"
                    ? "Voice message"
                    : "Message",
          lastMessageType: message.type,
          timestamp: message.timestamp,
          unreadCount: message.sender === "other" ? chat.unreadCount + 1 : chat.unreadCount,
        }
      }
      return chat
    })

    setChats(updatedChats)
  }

  const clearUnreadCount = (chatId) => {
    const updatedChats = chats.map((chat) => {
      if (chat.id === chatId) {
        return {
          ...chat,
          unreadCount: 0,
        }
      }
      return chat
    })

    setChats(updatedChats)
  }

  const markAllAsRead = () => {
    const updatedChats = chats.map((chat) => ({
      ...chat,
      unreadCount: 0,
    }))

    setChats(updatedChats)
  }

  const archiveChat = (chatId) => {
    const chatToArchive = chats.find((chat) => chat.id === chatId)
    if (chatToArchive) {
      setChats(chats.filter((chat) => chat.id !== chatId))
      setArchivedChats([...archivedChats, chatToArchive])
    }
  }

  const unarchiveChat = (chatId) => {
    const chatToUnarchive = archivedChats.find((chat) => chat.id === chatId)
    if (chatToUnarchive) {
      setArchivedChats(archivedChats.filter((chat) => chat.id !== chatId))
      setChats([...chats, chatToUnarchive])
    }
  }

  const blockUser = (userId) => {
    if (!blockedUsers.includes(userId)) {
      setBlockedUsers([...blockedUsers, userId])
    }
  }

  const unblockUser = (userId) => {
    setBlockedUsers(blockedUsers.filter((id) => id !== userId))
  }

  const clearChat = (chatId) => {
    setMessages(messages.filter((message) => message.chatId !== chatId))

    // Update last message in chat
    const updatedChats = chats.map((chat) => {
      if (chat.id === chatId) {
        return {
          ...chat,
          lastMessage: "No messages yet",
          lastMessageType: "text",
          unreadCount: 0,
        }
      }
      return chat
    })

    setChats(updatedChats)
  }

  return (
    <ChatContext.Provider
      value={{
        chats,
        archivedChats,
        messages,
        blockedUsers,
        addMessage,
        clearUnreadCount,
        markAllAsRead,
        archiveChat,
        unarchiveChat,
        blockUser,
        unblockUser,
        clearChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export const useChat = () => useContext(ChatContext)

