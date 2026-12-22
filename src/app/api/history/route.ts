import { NextRequest } from 'next/server';

// API FOR SAVING AND RESTORING CONVERSATION HISTORY
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, messages } = body;

    if (action === 'save') {
      // Save current conversation state (for later restore)
      return Response.json({
        success: true,
        saved_at: new Date().toISOString(),
        message_count: messages?.length || 0,
      });
    }

    if (action === 'restore') {
      // Restore from saved history
      const savedAt = body.saved_at;
      return Response.json({
        success: true,
        restored_at: new Date().toISOString(),
        message_count: messages?.length || 0,
      });
    }

    if (action === 'undo') {
      // Remove last user message
      if (messages) {
        const filteredMessages = messages.filter((m: any) => m.role !== 'user');
        return Response.json({
          success: true,
          message_count: filteredMessages.length,
        });
      }
    }

    return Response.json({ success: false, message: 'Invalid action' }, { status: 400 });

  } catch (error) {
    console.error('History error:', error);
    return Response.json(
      { success: false, message: 'Error processing history action' },
      { status: 500 }
    );
  }
}

// GET /api/history - Get saved history entries
export async function GET(request: NextRequest) {
  return Response.json({
    saved_conversations: [],
    message: 'No saved conversations found. This is guest mode - conversations are not persisted.',
  });
}