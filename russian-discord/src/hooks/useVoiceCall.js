import { useEffect, useState } from 'react'
import { LiveKitRoom, VideoConference } from '@livekit/components-react'
import '@livekit/components-styles'
import { useAppStore } from '../store/appStore'

export function VoiceCall({ channelName }) {
  const [token, setToken] = useState('')
  const { isVoiceConnected, setVoiceConnected } = useAppStore()
  
  useEffect(() => {
    // В реальном приложении вы должны получить токен с вашего бэкенда
    // Это пример, для продакшена нужен сервер для генерации токенов
    const getToken = async () => {
      try {
        // Здесь должен быть запрос к вашему серверу для получения токена LiveKit
        // Пример: const resp = await fetch('/api/get-token', { method: 'POST' })
        // const data = await resp.json()
        // setToken(data.token)
        
        // Для тестирования - заглушка
        console.log('Нужно настроить сервер для генерации LiveKit токенов')
      } catch (err) {
        console.error('Ошибка получения токена:', err)
      }
    }
    
    getToken()
  }, [channelName])
  
  if (!token || !isVoiceConnected) {
    return null
  }
  
  return (
    <LiveKitRoom
      video={false}
      audio={true}
      token={token}
      serverUrl={import.meta.env.VITE_LIVEKIT_URL}
      onDisconnected={() => setVoiceConnected(false)}
    >
      <VideoConference />
    </LiveKitRoom>
  )
}
