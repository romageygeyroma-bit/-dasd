import React from 'react'
import { Volume2, Mic, Headphones, Settings, LogOut } from 'lucide-react'

export default function MemberList({ members }) {
  const onlineMembers = members.filter(m => m.users?.status === 'online')
  const offlineMembers = members.filter(m => m.users?.status !== 'online')
  
  return (
    <div className="w-60 bg-discord-dark flex flex-col border-l border-discord-darker">
      <div className="h-12 px-4 flex items-center shadow-sm">
        <h3 className="font-bold text-white">Участники</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* Online members */}
        {onlineMembers.length > 0 && (
          <div>
            <h4 className="text-xs font-bold text-discord-muted uppercase mb-2 px-2">
              В сети — {onlineMembers.length}
            </h4>
            {onlineMembers.map((member) => (
              <div key={member.user_id} className="flex items-center px-2 py-1.5 rounded hover:bg-discord-light/50 cursor-pointer group">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-discord-blurple flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">
                      {member.users?.username?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-discord-green rounded-full border-2 border-discord-dark" />
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium text-white group-hover:text-discord-text">
                    {member.users?.username || 'User'}
                  </div>
                  {member.role === 'admin' && (
                    <div className="text-xs text-discord-blurple">Администратор</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Offline members */}
        {offlineMembers.length > 0 && (
          <div>
            <h4 className="text-xs font-bold text-discord-muted uppercase mb-2 px-2">
              Офлайн — {offlineMembers.length}
            </h4>
            {offlineMembers.map((member) => (
              <div key={member.user_id} className="flex items-center px-2 py-1.5 rounded hover:bg-discord-light/50 cursor-pointer group opacity-50">
                <div className="w-8 h-8 rounded-full bg-discord-gray flex items-center justify-center">
                  <span className="text-discord-muted text-sm font-semibold">
                    {member.users?.username?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium text-discord-muted group-hover:text-discord-text">
                    {member.users?.username || 'User'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* No members */}
        {members.length === 0 && (
          <div className="text-center text-discord-muted py-8">
            <p>Нет участников</p>
          </div>
        )}
      </div>
      
      {/* Voice controls */}
      <div className="h-[52px] bg-[#292b2f] flex items-center px-2 space-x-1">
        <button className="p-2 hover:bg-discord-light rounded text-discord-text hover:text-white">
          <Mic className="w-5 h-5" />
        </button>
        <button className="p-2 hover:bg-discord-light rounded text-discord-text hover:text-white">
          <Headphones className="w-5 h-5" />
        </button>
        <button className="p-2 hover:bg-discord-light rounded text-discord-text hover:text-white">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
