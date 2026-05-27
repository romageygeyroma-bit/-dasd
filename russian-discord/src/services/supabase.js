import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.')
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
)

// Database helper functions
export const db = {
  // Users
  async getUser(userId) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()
    if (error) throw error
    return data
  },

  async updateUser(userId, updates) {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()
    if (error) throw error
    return data
  },

  // Servers
  async getServers() {
    const { data, error } = await supabase
      .from('servers')
      .select(`
        *,
        channels (
          id,
          name,
          type,
          position
        ),
        members (
          user_id,
          role,
          users (
            id,
            username,
            avatar,
            discriminator
          )
        )
      `)
      .order('position')
    if (error) throw error
    return data
  },

  async createServer(name, ownerId) {
    const { data, error } = await supabase
      .from('servers')
      .insert({ name, owner_id: ownerId })
      .select()
      .single()
    if (error) throw error
    return data
  },

  // Channels
  async getChannels(serverId) {
    const { data, error } = await supabase
      .from('channels')
      .select('*')
      .eq('server_id', serverId)
      .order('position')
    if (error) throw error
    return data
  },

  async createChannel(serverId, name, type = 'text') {
    const { data, error } = await supabase
      .from('channels')
      .insert({ server_id: serverId, name, type })
      .select()
      .single()
    if (error) throw error
    return data
  },

  // Messages
  async getMessages(channelId, limit = 50) {
    const { data, error } = await supabase
      .from('messages')
      .select(`
        *,
        users (
          id,
          username,
          avatar,
          discriminator
        )
      `)
      .eq('channel_id', channelId)
      .order('created_at', { ascending: false })
      .limit(limit)
    if (error) throw error
    return data
  },

  async sendMessage(channelId, content, userId) {
    const { data, error } = await supabase
      .from('messages')
      .insert({ channel_id: channelId, content, user_id: userId })
      .select(`
        *,
        users (
          id,
          username,
          avatar,
          discriminator
        )
      `)
      .single()
    if (error) throw error
    return data
  },

  // Members
  async getMembers(serverId) {
    const { data, error } = await supabase
      .from('members')
      .select(`
        *,
        users (
          id,
          username,
          avatar,
          discriminator,
          status
        )
      `)
      .eq('server_id', serverId)
    if (error) throw error
    return data
  },

  async addMember(serverId, userId, role = 'member') {
    const { data, error } = await supabase
      .from('members')
      .insert({ server_id: serverId, user_id: userId, role })
      .select()
      .single()
    if (error) throw error
    return data
  },
}
