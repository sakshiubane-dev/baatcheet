import { useState } from "react"
import { 
  Modal, 
  View, 
  Text, 
  TouchableOpacity, 
  Image, 
  ScrollView, 
  StyleSheet,
  Dimensions,
  Alert
} from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"
import { useUser } from "../context/UserContext"

const ProfileModal = ({ visible, onClose, user, colors }) => {
  const navigation = useNavigation()
  const { logout } = useUser()
  const [showImagePreview, setShowImagePreview] = useState(false)

  const handleEditProfile = () => {
    onClose()
    navigation.navigate("EditProfile")
  }

  const handleSettings = () => {
    onClose()
    navigation.navigate("Settings")
  }
  
  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Logout",
          onPress: () => {
            onClose()
            logout()
          },
          style: "destructive"
        }
      ]
    )
  }

  return (
    <Modal visible={visible} transparent={true} animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: colors.bg }]}>
          {/* Header */}
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Profile</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalBody}>
            {/* Profile Info */}
            <View style={styles.profileInfo}>
              <TouchableOpacity 
                style={styles.avatarContainer}
                onPress={() => setShowImagePreview(true)}
              >
                <Image source={{ uri: user.avatar }} style={styles.avatar} />
                <View style={[styles.statusIndicator, { backgroundColor: "#4CAF50", borderColor: colors.bg }]} />
              </TouchableOpacity>
              
              <View style={styles.userInfo}>
                <Text style={[styles.userName, { color: colors.text }]}>{user.name}</Text>
                <View style={styles.userIdContainer}>
                  <Text style={[styles.userId, { color: colors.primary }]}>#{user.id}</Text>
                </View>
                <Text style={[styles.userStatus, { color: "#4CAF50" }]}>Active</Text>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.actionsSection}>
              <TouchableOpacity
                style={[styles.actionButton, { borderBottomColor: colors.border }]}
                onPress={handleEditProfile}
              >
                <Ionicons name="create-outline" size={20} color={colors.primary} style={styles.actionIcon} />
                <Text style={[styles.actionText, { color: colors.text }]}>Edit Profile</Text>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.actionButton, { borderBottomColor: colors.border }]} 
                onPress={handleSettings}
              >
                <Ionicons name="settings-outline" size={20} color={colors.primary} style={styles.actionIcon} />
                <Text style={[styles.actionText, { color: colors.text }]}>Settings</Text>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, { borderBottomColor: colors.border }]}
              >
                <Ionicons name="notifications-outline" size={20} color={colors.primary} style={styles.actionIcon} />
                <Text style={[styles.actionText, { color: colors.text }]}>Notifications</Text>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, { borderBottomColor: colors.border }]}
              >
                <Ionicons name="shield-outline" size={20} color={colors.primary} style={styles.actionIcon} />
                <Text style={[styles.actionText, { color: colors.text }]}>Privacy</Text>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleLogout}
              >
                <Ionicons name="log-out-outline" size={20} color="#FF3B30" style={styles.actionIcon} />
                <Text style={[styles.actionText, { color: "#FF3B30" }]}>Logout</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>

      {/* Image Preview Modal */}
      {showImagePreview && (
        <Modal
          visible={showImagePreview}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowImagePreview(false)}
        >
          <View style={styles.imagePreviewContainer}>
            <TouchableOpacity 
              style={styles.closePreviewButton}
              onPress={() => setShowImagePreview(false)}
            >
              <Ionicons name="close-circle" size={36} color="#FFFFFF" />
            </TouchableOpacity>
            <Image 
              source={{ uri: user.avatar }} 
              style={styles.previewImage} 
              resizeMode="contain"
            />
          </View>
        </Modal>
      )}
    </Modal>
  )
}

const { width, height } = Dimensions.get('window')

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "90%",
    maxHeight: "80%",
    borderRadius: 12,
    overflow: "hidden",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  modalBody: {
    maxHeight: 500,
  },
  profileInfo: {
    padding: 20,
    alignItems: "center",
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  statusIndicator: {
    position: "absolute",
    bottom: 5,
    right: 5,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
  },
  userInfo: {
    alignItems: "center",
  },
  userName: {
    fontSize: 22,
    fontWeight: "bold",
  },
  userIdContainer: {
    marginTop: 4,
  },
  userId: {
    fontSize: 16,
    fontWeight: "500",
  },
  userStatus: {
    fontSize: 14,
    marginTop: 4,
    fontWeight: "500",
  },
  actionsSection: {
    marginTop: 8,
    paddingBottom: 24,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
  },
  actionIcon: {
    marginRight: 16,
  },
  actionText: {
    fontSize: 16,
    flex: 1,
  },
  imagePreviewContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  previewImage: {
    width: width * 0.9,
    height: width * 0.9,
    borderRadius: 8,
  },
  closePreviewButton: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 10,
  }
})

export default ProfileModal