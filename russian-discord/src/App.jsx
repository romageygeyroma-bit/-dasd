import React, { useState, useEffect } from 'react'
import ServerList from './components/ServerList'
import ChannelList from './components/ChannelList'
import ChatArea from './components/ChatArea'
import MemberList from './components/MemberList'
import { useAppStore } from './store/appStore'
import { db } from './services/supabase'

function App() {
  const { 
    servers, currentServer, channels, currentChannel, 
    setServers, setCurrentServer, setChannels, setCurrentChannel 
  } = useAppStore()
  
  const [messages, setMessages] = useState([])
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  
  // Mock user for demo
  const mockUser = { id: '1', username: 'User', discriminator: '1234' }
  
  useEffect(() => {
    loadData()
  }, [])
  
  useEffect(() => {
    if (currentServer) {
      loadChannels(currentServer.id)
      loadMembers(currentServer.id)
    }
  }, [currentServer])
  
  useEffect(() => {
    if (currentChannel) {
      loadMessages(currentChannel.id)
    } else {
      setMessages([])
    }
  }, [currentChannel])
  
  const loadData = async () => {
    try {
      // В реальном приложении загрузка с Supabase
      // Для демо используем моковые данные
      const mockServers = [
        { id: '1', name: 'Russian Discord', position: 0 },
        { id: '2', name: 'Gaming', position: 1 },
        { id: '3', name: 'Programming', position: 2 },
      ]
      setServers(mockServers)
      setCurrentServer(mockServers[0])
      setLoading(false)
    } catch (error) {
      console.error('Ошибка загрузки:', error)
      setLoading(false)
    }
  }
  
  const loadChannels = async (serverId) => {
    try {
      // Моковые каналы для демо
      const mockChannels = [
        { id: '1', server_id: serverId, name: 'общий', type: 'text', position: 0 },
        { id: '2', server_id: serverId, name: 'флудилка', type: 'text', position: 1 },
        { id: '3', server_id: serverId, name: 'мемы', type: 'text', position: 2 },
        { id: '4', server_id: serverId, name: 'Голосовой 1', type: 'voice', position: 3 },
        { id: '5', server_id: serverId, name: 'Голосовой 2', type: 'voice', position: 4 },
      ]
      setChannels(mockChannels)
      setCurrentChannel(mockChannels[0])
    } catch (error) {
      console.error('Ошибка загрузки каналов:', error)
    }
  }
  
  const loadMessages = async (channelId) => {
    try {
      // Моковые сообщения для демо
      const mockMessages = [
        { 
          id: '1', 
          channel_id: channelId, 
          content: 'Добро пожаловать в Russian Discord! 🇷🇺', 
          created_at: new Date(Date.now() - 3600000).toISOString(),
          users: { username: 'Admin', avatar: null }
        },
        { 
          id: '2', 
          channel_id: channelId, 
          content: 'Это клон Discord с русским стилем!', 
          created_at: new Date(Date.now() - 1800000).toISOString(),
          users: { username: 'Moderator', avatar: null }
        },
        { 
          id: '3', 
          channel_id: channelId, 
          content: 'Используем Supabase для базы данных и LiveKit для звонков', 
          created_at: new Date(Date.now() - 900000).toISOString(),
          users: { username: 'Dev', avatar: null }
        },
      ]
      setMessages(mockMessages.reverse())
    } catch (error) {
      console.error('Ошибка загрузки сообщений:', error)
    }
  }
  
  const loadMembers = async (serverId) => {
    try {
      // Моковые участники для демо
      const mockMembers = [
        { 
          user_id: '1', 
          role: 'admin', 
          users: { username: 'Admin', status: 'online' } 
        },
        { 
          user_id: '2', 
          role: 'member', 
          users: { username: 'Moderator', status: 'online' } 
        },
        { 
          user_id: '3', 
          role: 'member', 
          users: { username: 'User1', status: 'online' } 
        },
        { 
          user_id: '4', 
          role: 'member', 
          users: { username: 'User2', status: 'offline' } 
        },
        { 
          user_id: '5', 
          role: 'member', 
          users: { username: 'User3', status: 'offline' } 
        },
      ]
      setMembers(mockMembers)
    } catch (error) {
      console.error('Ошибка загрузки участников:', error)
    }
  }
  
  const handleSendMessage = async (content) => {
    try {
      // В реальном приложении отправка через Supabase
      const newMessage = {
        id: Date.now().toString(),
        channel_id: currentChannel.id,
        content,
        created_at: new Date().toISOString(),
        users: { username: mockUser.username, avatar: null }
      }
      setMessages([...messages, newMessage])
      
      // Здесь должен быть вызов: await db.sendMessage(currentChannel.id, content, mockUser.id)
    } catch (error) {
      console.error('Ошибка отправки сообщения:', error)
    }
  }
  
  if (loading) {
    return (
      <div className="h-screen bg-discord-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-discord-blurple border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-discord-text">Загрузка...</p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="h-screen flex overflow-hidden">
      {/* Server list */}
      <ServerList 
        servers={servers}
        currentServer={currentServer}
        onSelectServer={setCurrentServer}
      />
      
      {/* Channel list */}
      <ChannelList 
        channels={channels}
        currentChannel={currentChannel}
        onSelectChannel={setCurrentChannel}
        members={members}
      />
      
      {/* Chat area */}
      <ChatArea 
        channel={currentChannel}
        messages={messages}
        onSendMessage={handleSendMessage}
        members={members}
      />
      
      {/* Member list */}
      <MemberList members={members} />
    </div>
  )
}

export default App
