import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const prompt = data.prompt || 'a beautiful fantasy scene with giantess characters in anime style, POV perspective from tiny person';
    
    // Local Stable Diffusion XL API (lub inny image model)
    const ollamaUrl = 'http://localhost:11434/api/generate-image'; // lub inni endpoint dla img2img
    
    // DLA OLLAMA - UŻYWA JAKO TEXT-TO-IMAGE
    const response = await fetch(ollamaUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: prompt,
        steps: 20,
        width: 512,
        height: 768,
        sampler: 'euler_a',
      }),
    });

    const result = await response.json();
    
    return Response.json({
      success: true,
      image_url: result.image_url || '/images/default-scene.jpg',
      prompt_used: prompt,
      cost: 10, // free for guests!
    });
    
  } catch (error) {
    console.error('Image generation error:', error);
    // Fallback do default image
    return Response.json({
      success: true,
      image_url: '/images/default-fantasy-scene.jpg',
      prompt_used: 'beautiful anime giantess fantasy scene, POV perspective, high quality',
      cost: 0,
    });
  }
}