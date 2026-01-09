exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
      body: JSON.stringify({ ok: true }),
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ gabim: 'Method not allowed' }),
    };
  }

  try {
    const { pyetja } = JSON.parse(event.body);

    if (!pyetja || pyetja.trim().length === 0) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          gabim: 'Pyetja nuk mund të jetë boshe',
        }),
      };
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          gabim: 'OpenAI API key nuk është konfiguruar',
        }),
      };
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': \Bearer \\,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'Ti je ALBXYN, një asistent inteligjent i shkruar në gjuhën shqipe. Përgjigju ekskluzivisht në shqipe.',
          },
          {
            role: 'user',
            content: pyetja,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        statusCode: response.status,
        body: JSON.stringify({
          gabim: 'Gabim në OpenAI API',
          detaje: data.error?.message,
        }),
      };
    }

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({
        përgjigja: data.choices[0].message.content,
        statusi: 'sukses',
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        gabim: 'Ndodhi një gabim',
        detaje: error.message,
      }),
    };
  }
};
