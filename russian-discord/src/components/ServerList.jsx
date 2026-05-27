import React from 'react'
import { Hash } from 'lucide-react'

export default function ServerList({ servers, currentServer, onSelectServer }) {
  return (
    <div className="w-[72px] bg-discord-darker flex flex-col items-center py-3 overflow-y-auto">
      {/* Home button */}
      <button className="w-12 h-12 bg-discord-blurple rounded-[24px] hover:rounded-[16px] transition-all duration-200 flex items-center justify-center mb-2 group">
        <Hash className="w-6 h-6 text-white" />
      </button>
      
      <div className="w-8 h-[2px] bg-discord-light rounded-full mb-2" />
      
      {/* Server list */}
      {servers.map((server) => (
        <button
          key={server.id}
          onClick={() => onSelectServer(server)}
          className={`w-12 h-12 rounded-[24px] hover:rounded-[16px] transition-all duration-200 flex items-center justify-center mb-2 group relative ${
            currentServer?.id === server.id 
              ? 'bg-discord-green' 
              : 'bg-discord-gray hover:bg-discord-blurple'
          }`}
        >
          {currentServer?.id === server.id && (
            <div className="absolute -left-4 w-1 h-8 bg-white rounded-r-full" />
          )}
          {server.icon ? (
            <img src={server.icon} alt={server.name} className="w-full h-full object-cover rounded-[24px]" />
          ) : (
            <span className="text-white font-semibold text-sm">
              {server.name.substring(0, 2).toUpperCase()}
            </span>
          )}
        </button>
      ))}
      
      {/* Add server button */}
      <button className="w-12 h-12 bg-discord-gray rounded-[24px] hover:rounded-[16px] hover:bg-discord-green transition-all duration-200 flex items-center justify-center mt-2 group">
        <span className="text-discord-green group-hover:text-white text-2xl font-light">+</span>
      </button>
    </div>
  )
}
