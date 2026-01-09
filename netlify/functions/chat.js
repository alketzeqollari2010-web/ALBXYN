// Funksoni Netlify për ALBXYN
// Ky funksion përballon kërkesat /api/chat dhe bën proxy tek OpenAI

const axios = require('axios');

exports.handler = async function(event, context) {
  try {
    if (event.httpMethod !== 'POST') {
      return {
        statusCode: 405,
        body: JSON.stringify({ gabim: 'Metoda e pa lejuar. Përdor POST.' })
      };
    }

    const body = JSON.parse(event.body || '{}');
    const pyetja = (body.pyetja || '').toString().trim();

    if (!pyetja) {
      return {
        statusCode: 400,
        body: JSON.stringify({ gabim: 'Pyetja nuk mund të jetë bosh. Lutemi shkruani diçka.' })
      };
    }

    if (pyetja.length > 2000) {
      return {
        statusCode: 400,
        body: JSON.stringify({ gabim: 'Pyetja është shumë e gjatë. Maksimumi 2000 karaktere.' })
      };
    }

    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
    if (!OPENAI_API_KEY) {
      return {
        statusCode: 500,
        body: JSON.stringify({ gabim: 'Serveri nuk është konfiguruar me API key.' })
      };
    }

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'Ti je ALBXYN, një asistent inteligjent që përgjigjet gjithmonë në shqip. Mos përdor gjuhë të tjera.' },
          { role: 'user', content: pyetja }
        ],
        temperature: 0.7,
        max_tokens: 1000
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const reply = response.data?.choices?.[0]?.message?.content || '';

    return {
      statusCode: 200,
      body: JSON.stringify({ përgjigja: reply, statusi: 'sukses' })
    };

  } catch (err) {
    console.error('Gabim në funksionin /api/chat:', err?.message || err);

    const status = err.response?.status || 500;
    let mesazh = 'Ndodhi një gabim. Përpiquni përsëri më vonë.';

    if (status === 401) mesazh = 'Gabim në autentifikimin e OpenAI. Kontrollo API key-in.';
    if (status === 429) mesazh = 'Shumë kërkesa. Përpiquni më vonë.';

    return {
      statusCode: status,
      body: JSON.stringify({ gabim: mesazh })
    };
  }
};
