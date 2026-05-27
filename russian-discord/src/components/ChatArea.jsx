import React, { useState, useRef, useEffect } from 'react'
import { Send, Gift, Smile, Plus, Image } from 'lucide-react'

export default function ChatArea({ channel, messages, onSendMessage, members }) {
  const [messageInput, setMessageInput] = useState('')
  const messagesEndRef = useRef(null)
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }
  
  useEffect(() => {
    scrollToBottom()
  }, [messages])
  
  const handleSendMessage = (e) => {
    e.preventDefault()
    if (messageInput.trim()) {
      onSendMessage(messageInput)
      setMessageInput('')
    }
  }
  
  if (!channel) {
    return (
      <div className="flex-1 bg-discord-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-discord-dark rounded-full flex items-center justify-center mx-auto mb-4">
            <Hash className="w-12 h-12 text-discord-muted" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Добро пожаловать в Russian Discord!</h3>
          <p className="text-discord-muted">Выберите канал чтобы начать общение</p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="flex-1 flex flex-col bg-discord-bg">
      {/* Channel header */}
      <div className="h-12 px-4 flex items-center shadow-sm border-b border-discord-darker">
        <Hash className="w-6 h-6 text-discord-muted mr-2" />
        <h3 className="font-bold text-white">{channel.name}</h3>
      </div>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-discord-muted mt-8">
            <p>Это начало канала #{channel.name}</p>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className="flex group hover:bg-discord-light/30 -mx-4 px-4 py-1">
              <div className="w-10 h-10 rounded-full bg-discord-blurple flex-shrink-0 flex items-center justify-center mr-4 mt-0.5">
                <span className="text-white font-semibold">
                  {message.users?.username?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline">
                  <span className="font-semibold text-white mr-2">
                    {message.users?.username || 'User'}
                  </span>
                  <span className="text-xs text-discord-muted">
                    {new Date(message.created_at).toLocaleTimeString('ru-RU', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
                <p className="text-discord-text whitespace-pre-wrap break-words">{message.content}</p>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Message input */}
      <div className="px-4 pb-4">
        <form onSubmit={handleSendMessage} className="flex items-center bg-[#40444b] rounded-lg px-4 py-2.5">
          <button type="button" className="text-discord-muted hover:text-white mr-4">
            <Plus className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            placeholder={`Написать сообщение в #${channel.name}`}
            className="flex-1 bg-transparent text-white placeholder-discord-muted outline-none"
          />
          <div className="flex items-center space-x-3 ml-4">
            <button type="button" className="text-discord-muted hover:text-white">
              <Gift className="w-5 h-5" />
            </button>
            <button type="button" className="text-discord-muted hover:text-white">
              <Image className="w-5 h-5" />
            </button>
            <button type="button" className="text-discord-muted hover:text-white">
              <Smile className="w-5 h-5" />
            </button>
            {messageInput.trim() && (
              <button type="submit" className="text-discord-blurple hover:text-white">
                <Send className="w-5 h-5" />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
