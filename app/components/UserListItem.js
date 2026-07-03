import { View, Text, TouchableOpacity, Image } from "react-native"
import tw from "twrnc"

const UserListItem = ({ user, onPress, theme }) => {
  const textColor = theme === "dark" ? tw`text-white` : tw`text-gray-800`
  const bgHover = theme === "dark" ? tw`active:bg-gray-700` : tw`active:bg-gray-200`

  return (
    <TouchableOpacity
      style={[tw`flex-row items-center p-4 border-b border-gray-200 dark:border-gray-700`, bgHover]}
      onPress={onPress}
    >
      <View style={tw`relative`}>
        <Image source={{ uri: user.avatar }} style={tw`w-10 h-10 rounded-full mr-3`} />
        {user.online && (
          <View
            style={tw`absolute bottom-0 right-2 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white dark:border-gray-800`}
          />
        )}
      </View>

      <View style={tw`flex-1`}>
        <Text style={[tw`font-medium`, textColor]}>{user.name}</Text>
        <Text style={tw`text-xs text-gray-500`}>{user.status || "Online"}</Text>
      </View>
    </TouchableOpacity>
  )
}

export default UserListItem

