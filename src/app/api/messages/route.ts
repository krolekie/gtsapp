import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // GUEST MODE - FREE CREDITS (100 per day max)
    const guestCredits = 100;
    
    // Local Ollama API call
    const ollamaUrl = 'http://localhost:11434/api/generate';
    
    // Build conversation context
    const messages = data.messages || [];
    const systemPrompt = "You are GTSPlay - an AI roleplay bot. You generate giantess-themed stories from a tiny person's POV. Keep responses short and engaging. Describe scenes vividly. Always stay in character.";
    
    const response = await fetch(ollamaUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3.2:1b', // lub inny local model
        prompt: data.prompt || '',
        suffix: data.suffix || '',
        system: systemPrompt,
        temperature: 0.7,
        top_p: 0.9,
        stream: false,
      }),
    });

    const result = await response.json();
    
    return Response.json({
      success: true,
      message: result.response,
      cost: 1, // free for guests!
      credits_remaining: guestCredits,
    });
    
  } catch (error) {
    console.error('Ollama API error:', error);
    return Response.json(
      { 
        success: false, 
        message: 'AI is thinking...', 
        cost: 0,
        credits_remaining: 100,
      },
      { status: 500 }
    );
  }
}