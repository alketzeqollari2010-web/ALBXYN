const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

exports.handler = async (event) => {
  // Allow only POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed. Use POST.' }),
    };
  }

  try {
    // Parse request body
    let body;
    try {
      body = JSON.parse(event.body || '{}');
    } catch (e) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Invalid JSON in request body' }),
      };
    }

    const userMessage = (body.message || '').toString().trim();

    // Validate message
    if (!userMessage) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Message cannot be empty' }),
      };
    }

    if (userMessage.length > 4000) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Message too long (max 4000 characters)' }),
      };
    }

    // Check API key exists
    if (!process.env.OPENAI_API_KEY) {
      console.error('OPENAI_API_KEY is not set in environment variables');
      return {
        statusCode: 500,
        body: JSON.stringify({
          error: 'Server not configured. Set OPENAI_API_KEY in Netlify environment variables.',
        }),
      };
    }

    // Call OpenAI API
    const message = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are ALBXYN, a helpful Albanian AI assistant. Always respond in Albanian.',
        },
        {
          role: 'user',
          content: userMessage,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const reply = message.choices[0]?.message?.content || '';

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        reply,
        status: 'success',
      }),
    };
  } catch (error) {
    console.error('OpenAI API error:', error);

    let statusCode = 500;
    let errorMessage = 'An error occurred processing your request.';

    if (error.status === 401) {
      statusCode = 401;
      errorMessage = 'Invalid OpenAI API key. Check Netlify environment variables.';
    } else if (error.status === 429) {
      statusCode = 429;
      errorMessage = 'Too many requests. Please try again later.';
    } else if (error.status === 503) {
      statusCode = 503;
      errorMessage = 'OpenAI service unavailable. Try again later.';
    }

    return {
      statusCode,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        error: errorMessage,
      }),
    };
  }
};
