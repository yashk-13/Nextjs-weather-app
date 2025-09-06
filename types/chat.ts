export interface Message {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
  isStreaming?: boolean
}

export interface ChatThread {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
  isShared?: boolean
  shareId?: string
}

export interface ChatState {
  currentThread: ChatThread | null
  threads: ChatThread[]
  isLoading: boolean
  error: string | null
}

export interface SharedConversation {
  shareId: string
  threadId: string
  title: string
  messages: Message[]
  createdAt: Date
  expiresAt?: Date
}

export interface ShareResponse {
  shareId: string
  shareUrl: string
}
