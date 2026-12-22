import { NextRequest } from 'next/server';

// FREE CREDITS FOR GUESTS - NO PAYMENTS NEEDED!
export async function POST(request: NextRequest) {
  try {
    // Guest mode - unlimited free credits!
    const guestCredits = 100;
    
    return Response.json({
      success: true,
      credits_added: guestCredits,
      total_credits: Infinity, // Unlimited for guests!
      message: 'Guest credits added successfully! Enjoy unlimited chatting!',
    });
    
  } catch (error) {
    console.error('Add credits error:', error);
    return Response.json(
      { success: false, message: 'Error adding credits' },
      { status: 500 }
    );
  }
}

// GET /api/credits - Get current credits (always unlimited for guests)
export async function GET(request: NextRequest) {
  return Response.json({
    credits: Infinity,
    is_guest: true,
    refresh_needed: false,
  });
}