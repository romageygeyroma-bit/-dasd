import React from 'react'
import { Hash, Volume2 } from 'lucide-react'

export default function ChannelList({ channels, currentChannel, onSelectChannel, members }) {
  const textChannels = channels.filter(c => c.type === 'text')
  const voiceChannels = channels.filter(c => c.type === 'voice')
  
  return (
    <div className="w-60 bg-discord-dark flex flex-col">
      {/* Server header */}
      <div className="h-12 px-4 flex items-center shadow-sm border-b border-discord-darker">
        <h2 className="font-bold text-white truncate">Russian Discord</h2>
      </div>
      
      {/* Channels */}
      <div className="flex-1 overflow-y-auto p-2">
        {/* Text channels */}
        {textChannels.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center justify-between px-2 mb-1">
              <span className="text-xs font-bold text-discord-muted uppercase">Текстовые каналы</span>
            </div>
            {textChannels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => onSelectChannel(channel)}
                className={`w-full flex items-center px-2 py-1.5 rounded mb-0.5 group ${
                  currentChannel?.id === channel.id 
                    ? 'bg-discord-light text-white' 
                    : 'text-discord-muted hover:bg-discord-light hover:text-white'
                }`}
              >
                <Hash className="w-5 h-5 mr-1.5" />
                <span className="truncate">{channel.name}</span>
              </button>
            ))}
          </div>
        )}
        
        {/* Voice channels */}
        {voiceChannels.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center justify-between px-2 mb-1">
              <span className="text-xs font-bold text-discord-muted uppercase">Голосовые каналы</span>
            </div>
            {voiceChannels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => onSelectChannel(channel)}
                className={`w-full flex items-center px-2 py-1.5 rounded mb-0.5 group ${
                  currentChannel?.id === channel.id 
                    ? 'bg-discord-light text-white' 
                    : 'text-discord-muted hover:bg-discord-light hover:text-white'
                }`}
              >
                <Volume2 className="w-5 h-5 mr-1.5" />
                <span className="truncate">{channel.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      
      {/* User panel */}
      <div className="h-[52px] bg-[#292b2f] flex items-center px-2">
        <div className="flex items-center">
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-discord-blurple flex items-center justify-center">
              <span className="text-white text-sm font-semibold">U</span>
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-discord-green rounded-full border-2 border-[#292b2f]" />
          </div>
          <div className="ml-2">
            <div className="text-sm font-semibold text-white">User</div>
            <div className="text-xs text-discord-muted">#1234</div>
          </div>
        </div>
      </div>
    </div>
  )
}
