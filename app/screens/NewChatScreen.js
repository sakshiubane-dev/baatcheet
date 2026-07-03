import { useState } from "react"
import { 
  Modal, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet,
  KeyboardAvoidingView,
  Platform
} from "react-native"
import { Ionicons } from "@expo/vector-icons"

const NewChatScreen = ({ visible, onClose, onSubmit, colors }) => {
  const [username, setUsername] = useState("")
  const [profileCode, setProfileCode] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = () => {
    if (!username.trim()) {
      setError("Username is required")
      return
    }
    
    if (!profileCode.trim()) {
      setError("Profile code is required")
      return
    }
    
    onSubmit({ username, profileCode })
    resetForm()
  }
  
  const resetForm = () => {
    setUsername("")
    setProfileCode("")
    setError("")
  }
  
  const handleClose = () => {
    resetForm()
    onClose()
  }

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.modalContainer}
      >
        <View style={[styles.modalContent, { backgroundColor: colors.bg }]}>
          <View style={[styles.header, { borderBottomColor: colors.border }]}>
            <TouchableOpacity onPress={handleClose}>
              <Ionicons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={[styles.title, { color: colors.text }]}>New Chat</Text>
            <View style={styles.placeholder} />
          </View>
          
          <View style={styles.form}>
            <Text style={[styles.subtitle, { color: colors.text }]}>
              Connect with a user
            </Text>
            
            <View style={styles.inputContainer}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>Username</Text>
              <TextInput
                style={[
                  styles.input, 
                  { 
                    backgroundColor: colors.cardBg || colors.bg,
                    borderColor: colors.border,
                    color: colors.text
                  }
                ]}
                placeholder="Enter username"
                placeholderTextColor={colors.textSecondary}
                value={username}
                onChangeText={setUsername}
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>Profile Code</Text>
              <TextInput
                style={[
                  styles.input, 
                  { 
                    backgroundColor: colors.cardBg || colors.bg,
                    borderColor: colors.border,
                    color: colors.text
                  }
                ]}
                placeholder="Enter profile code (e.g. #1234)"
                placeholderTextColor={colors.textSecondary}
                value={profileCode}
                onChangeText={(text) => {
                  // Remove # if user types it
                  const code = text.startsWith('#') ? text.substring(1) : text
                  setProfileCode(code)
                }}
                keyboardType="numeric"
              />
            </View>
            
            {error ? (
              <Text style={styles.errorText}>{error}</Text>
            ) : null}
            
            <TouchableOpacity 
              style={[styles.submitButton, { backgroundColor: colors.primary }]}
              onPress={handleSubmit}
            >
              <Text style={styles.submitButtonText}>Connect</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  placeholder: {
    width: 24,
  },
  form: {
    padding: 20,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  errorText: {
    color: "#FF3B30",
    marginBottom: 16,
    fontSize: 14,
  },
  submitButton: {
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
})

export default NewChatScreen