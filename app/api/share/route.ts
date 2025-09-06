import type { NextRequest } from "next/server"
import type { ChatThread, SharedConversation } from "@/types/chat"

// In-memory storage for demo (use database in production)
const sharedConversations = new Map<string, SharedConversation>()

export async function POST(request: NextRequest) {
  try {
    const { thread }: { thread: ChatThread } = await request.json()

    if (!thread || !thread.messages.length) {
      return Response.json({ error: "Invalid thread data" }, { status: 400 })
    }

    const shareId = crypto.randomUUID()
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"

    const sharedConversation: SharedConversation = {
      shareId,
      threadId: thread.id,
      title: thread.title,
      messages: thread.messages,
      createdAt: thread.createdAt,
      // Optional: Set expiration (30 days from now)
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    }

    sharedConversations.set(shareId, sharedConversation)

    return Response.json({
      shareId,
      shareUrl: `${baseUrl}/shared/${shareId}`,
    })
  } catch (error) {
    console.error("Share API error:", error)
    return Response.json({ error: "Failed to share conversation" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const shareId = searchParams.get("shareId")

    if (!shareId) {
      return Response.json({ error: "Share ID is required" }, { status: 400 })
    }

    const sharedConversation = sharedConversations.get(shareId)

    if (!sharedConversation) {
      return Response.json({ error: "Conversation not found" }, { status: 404 })
    }

    // Check if expired
    if (sharedConversation.expiresAt && new Date() > sharedConversation.expiresAt) {
      sharedConversations.delete(shareId)
      return Response.json({ error: "Conversation has expired" }, { status: 410 })
    }

    return Response.json(sharedConversation)
  } catch (error) {
    console.error("Share GET API error:", error)
    return Response.json({ error: "Failed to retrieve conversation" }, { status: 500 })
  }
}
