"use client"

import { useState, useEffect } from "react"
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import * as SplashScreen from "expo-splash-screen"
import { SafeAreaProvider } from "react-native-safe-area-context"
import * as Font from "expo-font"
import { StatusBar } from "expo-status-bar"

// Screens
import HomeScreen from "./app/screens/HomeScreen"
import ChatScreen from "./app/screens/ChatScreen"
import ProfileScreen from "./app/screens/ProfileScreen"
import EditProfileScreen from "./app/screens/EditProfileScreen"
import FriendsScreen from "./app/screens/FriendsScreen"
import ArchivedScreen from "./app/screens/ArchivedScreen"
import UserProfileScreen from "./app/screens/UserProfileScreen"
import SettingsScreen from "./app/screens/SettingsScreen"
import NewChatScreen from "./app/screens/NewChatScreen"


// Components
import TabBar from "./app/components/TabBar"

// Context Providers
import { ThemeProvider, useTheme } from "./app/context/ThemeContext"
import { UserProvider } from "./app/context/UserContext"
import { ChatProvider } from "./app/context/ChatContext"

const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

// Keep splash screen visible until fonts load
SplashScreen.preventAutoHideAsync()

function MainTabs() {
  const { getThemeColors } = useTheme()
  const colors = getThemeColors()
  
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 65,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
      }}
      tabBar={props => <TabBar {...props} colors={colors} />}

    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Friends" component={FriendsScreen} />
      <Tab.Screen name="Archived" component={ArchivedScreen} />
    </Tab.Navigator>
  )
}

export default function App() {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const loadFonts = async () => {
      try {
        await Font.loadAsync({
          "Roboto-Regular": require("./assets/fonts/Roboto-Regular.ttf"),
          "Roboto-Bold": require("./assets/fonts/Roboto-Bold.ttf"),
          "Roboto-Medium": require("./assets/fonts/Roboto-Medium.ttf"),
        });
    
        setIsReady(true); // Mark as ready after fonts load
        await SplashScreen.hideAsync(); // Hide splash screen
      } catch (error) {
        console.warn("Error loading fonts:", error);
      }
    };

    loadFonts()
  }, [])

  if (!isReady) {
    return null // Prevent rendering if fonts aren't ready
  }

  try {
    return (
      <SafeAreaProvider>
        <ThemeProvider>
          <UserProvider>
            <ChatProvider>
              <NavigationContainer>
                <StatusBar style="auto" />
                <Stack.Navigator initialRouteName="Main" screenOptions={{ headerShown: false }}>
                  <Stack.Screen name="Main" component={MainTabs} />
                  <Stack.Screen name="Chat" component={ChatScreen} />
                  <Stack.Screen name="Profile" component={ProfileScreen} />
                  <Stack.Screen name="EditProfile" component={EditProfileScreen} />
                  <Stack.Screen name="UserProfile" component={UserProfileScreen} />
                  <Stack.Screen name="Settings" component={SettingsScreen} />
                  <Stack.Screen name="NewChat" component={NewChatScreen} />
                </Stack.Navigator>
              </NavigationContainer>
            </ChatProvider>
          </UserProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    )
  } catch (error) {
    console.error("App crashed:", error)
    return null
  }
}