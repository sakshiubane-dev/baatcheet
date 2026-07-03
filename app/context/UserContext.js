"use client"

import { createContext, useState, useContext } from "react"

const UserContext = createContext()

// Default user
const defaultUser = {
  id: "6969",
  name: "Aditya",
  email: "adityasawant0708@outlook.com",
  avatar: "https://randomuser.me/api/portraits/men/1.jpg",
  status: "Active",
  bio: "Software developer and tech enthusiast",
  online: true,
}

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(defaultUser)

  const updateUser = (userData) => {
    setCurrentUser({ ...currentUser, ...userData })
  }

  return <UserContext.Provider value={{ currentUser, updateUser }}>{children}</UserContext.Provider>
}

export const useUser = () => useContext(UserContext)

