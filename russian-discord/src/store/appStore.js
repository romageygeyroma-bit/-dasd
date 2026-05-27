import { create } from 'zustand'

export const useAppStore = create((set, get) => ({
  // User state
  user: null,
  isAuthenticated: false,
  
  // Server state
  servers: [],
  currentServer: null,
  
  // Channel state
  channels: [],
  currentChannel: null,
  
  // Voice call state
  isVoiceConnected: false,
  voiceChannelId: null,
  
  // Actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  logout: () => set({ user: null, isAuthenticated: false, currentServer: null, currentChannel: null }),
  
  setServers: (servers) => set({ servers }),
  setCurrentServer: (server) => set({ currentServer: server }),
  
  setChannels: (channels) => set({ channels }),
  setCurrentChannel: (channel) => set({ currentChannel: channel }),
  
  setVoiceConnected: (connected) => set({ isVoiceConnected: connected }),
  setVoiceChannel: (channelId) => set({ voiceChannelId: channelId }),
}))
