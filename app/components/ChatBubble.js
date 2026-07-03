"use client"

import React, { useState } from "react"
import { View, Text, Image, TouchableOpacity, Linking, StyleSheet } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { Audio } from "expo-av"

const ChatBubble = ({ message, colors }) => {
  const isMe = message.sender === "me"
  const [sound, setSound] = useState()
  const [isPlaying, setIsPlaying] = useState(false)

  // Format timestamp
  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  // Format audio duration
  const formatDuration = (seconds) => {
    if (!seconds) return "0:00"
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`
  }

  // Play audio
  const playSound = async (audioUrl) => {
    try {
      // Unload previous sound if exists
      if (sound) {
        await sound.unloadAsync()
      }

      // Load and play the audio
      const { sound: newSound } = await Audio.Sound.createAsync({ uri: audioUrl }, { shouldPlay: true })

      setSound(newSound)
      setIsPlaying(true)

      // Listen for playback status updates
      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setIsPlaying(false)
        }
      })
    } catch (error) {
      console.error("Error playing sound", error)
    }
  }

  // Pause audio
  const pauseSound = async () => {
    if (sound) {
      await sound.pauseAsync()
      setIsPlaying(false)
    }
  }

  // Clean up sound when component unmounts
  React.useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync()
        }
      : undefined
  }, [sound])

  const renderContent = () => {
    switch (message.type) {
      case "image":
        return <Image source={{ uri: message.imageUrl }} style={styles.image} resizeMode="cover" />
      case "file":
        return (
          <TouchableOpacity
            style={[styles.fileContainer, { backgroundColor: "rgba(0,0,0,0.05)" }]}
            onPress={() => Linking.openURL(message.fileUrl)}
          >
            <Ionicons name="document" size={24} color={colors.primary} style={styles.fileIcon} />
            <View style={styles.fileInfo}>
              <Text style={{ color: isMe ? "white" : colors.text }} numberOfLines={1}>
                {message.fileName}
              </Text>
              <Text style={[styles.fileSize, { color: isMe ? "rgba(255,255,255,0.7)" : colors.textSecondary }]}>
                {(message.fileSize / 1024).toFixed(1)} KB
              </Text>
            </View>
            <Ionicons name="download-outline" size={20} color={isMe ? "white" : colors.primary} />
          </TouchableOpacity>
        )
      case "audio":
        return (
          <TouchableOpacity
            style={[styles.audioContainer, { backgroundColor: "rgba(0,0,0,0.05)" }]}
            onPress={() => (isPlaying ? pauseSound() : playSound(message.audioUrl))}
          >
            <View style={styles.audioIconContainer}>
              <Ionicons name={isPlaying ? "pause" : "play"} size={24} color={isMe ? "white" : colors.primary} />
            </View>
            <View style={styles.audioWaveform}>
              {/* Simplified waveform visualization */}
              {Array.from({ length: 10 }).map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.waveformBar,
                    {
                      height: 4 + Math.random() * 12,
                      backgroundColor: isMe ? "white" : colors.primary,
                      opacity: isPlaying ? 0.7 + Math.random() * 0.3 : 0.5,
                    },
                  ]}
                />
              ))}
            </View>
            <Text style={[styles.audioDuration, { color: isMe ? "white" : colors.text }]}>
              {formatDuration(message.audioDuration)}
            </Text>
          </TouchableOpacity>
        )
      default:
        return <Text style={{ color: isMe ? "white" : colors.text }}>{message.text}</Text>
    }
  }

  return (
    <View style={[styles.container, isMe ? styles.myContainer : styles.otherContainer]}>
      <View
        style={[
          styles.bubble,
          message.type === "text" &&
            (isMe
              ? [styles.myBubble, { backgroundColor: colors.bubble.me }]
              : [styles.otherBubble, { backgroundColor: colors.bubble.other }]),
        ]}
      >
        {renderContent()}
      </View>
      <Text
        style={[styles.timestamp, { color: colors.textSecondary }, isMe ? styles.myTimestamp : styles.otherTimestamp]}
      >
        {formatTime(message.timestamp)}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
    maxWidth: "75%",
  },
  myContainer: {
    alignSelf: "flex-end",
  },
  otherContainer: {
    alignSelf: "flex-start",
  },
  bubble: {
    borderRadius: 16,
    padding: 12,
  },
  myBubble: {
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    borderBottomLeftRadius: 4,
  },
  timestamp: {
    fontSize: 12,
    marginTop: 4,
  },
  myTimestamp: {
    textAlign: "right",
  },
  otherTimestamp: {
    textAlign: "left",
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 8,
  },
  fileContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderRadius: 8,
  },
  fileIcon: {
    marginRight: 8,
  },
  fileInfo: {
    flex: 1,
  },
  fileSize: {
    fontSize: 12,
  },
  audioContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderRadius: 8,
    minWidth: 150,
  },
  audioIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  audioWaveform: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    height: 24,
    marginRight: 8,
  },
  waveformBar: {
    width: 3,
    marginHorizontal: 1,
    borderRadius: 1,
  },
  audioDuration: {
    fontSize: 12,
    marginLeft: 4,
  },
})

export default ChatBubble

