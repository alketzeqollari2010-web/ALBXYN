// ALBXYN Cloudflare Worker
// This handles both the frontend and API calls to OpenAI

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    // Handle preflight requests
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: corsHeaders
      });
    }

    // Serve the main HTML page for root
    if (url.pathname === '/' || url.pathname === '/index.html') {
      return new Response(getHTML(), {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          ...corsHeaders
        }
      });
    }

    // API endpoint for chat
    if (url.pathname === '/api/chat' && request.method === 'POST') {
      try {
        const contentType = request.headers.get('content-type') || '';
        
        if (!contentType.includes('application/json')) {
          return new Response(
            JSON.stringify({ gabim: 'Content-Type duhet të jetë application/json' }),
            {
              status: 400,
              headers: {
                'Content-Type': 'application/json',
                ...corsHeaders
              }
            }
          );
        }

        const requestBody = await request.json();
        const { pyetja } = requestBody;

        // Validate input
        if (!pyetja || pyetja.trim().length === 0) {
          return new Response(
            JSON.stringify({ 
              gabim: 'Pyetja nuk mund të jetë boshe. Lutemi shkruani një pyetje të vlefshme.' 
            }),
            {
              status: 400,
              headers: {
                'Content-Type': 'application/json',
                ...corsHeaders
              }
            }
          );
        }

        if (pyetja.length > 2000) {
          return new Response(
            JSON.stringify({ 
              gabim: 'Pyetja është shumë e gjatë. Maksimumi është 2000 karaktere.' 
            }),
            {
              status: 400,
              headers: {
                'Content-Type': 'application/json',
                ...corsHeaders
              }
            }
          );
        }

        // Check if OpenAI API key is available
        if (!env.OPENAI_API_KEY) {
          console.error('OpenAI API key is missing');
          return new Response(
            JSON.stringify({ 
              gabim: 'OpenAI API key nuk është konfiguruar. Kontaktoni administratorin.' 
            }),
            {
              status: 500,
              headers: {
                'Content-Type': 'application/json',
                ...corsHeaders
              }
            }
          );
        }

        // Call OpenAI API
        const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${env.OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
            'User-Agent': 'ALBXYN-Cloudflare-Worker'
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'Ti je ALBXYN, një asistent inteligjent i shkruar në gjuhën shqipe. Ti duhet të përgjigjesh ekskluzivisht në gjuhën shqipe, me qartësi, saktësi dhe profesionalizëm. Jep përgjigje të strukturuara, të rëndësishme dhe të dobishme për përdoruesit. Mos përdor gjuhë të tjera ndonjëherë, vetëm shqip.'
              },
              {
                role: 'user',
                content: pyetja
              }
            ],
            temperature: 0.7,
            max_tokens: 1000
          })
        });

        if (!openaiResponse.ok) {
          const errorData = await openaiResponse.json();
          console.error('OpenAI API error:', errorData);
          
          let errorMessage = 'Gabim në OpenAI API';
          if (openaiResponse.status === 401) {
            errorMessage = 'API key i pavlefshëm. Kontrolloni kodin tuaj API.';
          } else if (openaiResponse.status === 429) {
            errorMessage = 'Keni tejkaluar limitin e kërkesave. Provoni përsëri më vonë.';
          } else if (openaiResponse.status === 503) {
            errorMessage = 'OpenAI shërbimi është i zënë. Provoni përsëri më vonë.';
          }
          
          return new Response(
            JSON.stringify({ gabim: errorMessage }),
            {
              status: openaiResponse.status,
              headers: {
                'Content-Type': 'application/json',
                ...corsHeaders
              }
            }
          );
        }

        const data = await openaiResponse.json();
        const përgjigjAI = data.choices[0].message.content;

        return new Response(
          JSON.stringify({ 
            përgjigja: përgjigjAI,
            statusi: 'sukses'
          }),
          {
            headers: {
              'Content-Type': 'application/json',
              ...corsHeaders
            }
          }
        );

      } catch (error) {
        console.error('Server error:', error);
        
        return new Response(
          JSON.stringify({ 
            gabim: 'Ndodhi një gabim të papritur. Provoni përsëri më vonë.',
            detaje: error.message
          }),
          {
            status: 500,
            headers: {
              'Content-Type': 'application/json',
              ...corsHeaders
            }
          }
        );
      }
    }

    // Status endpoint
    if (url.pathname === '/api/statusi') {
      return new Response(
        JSON.stringify({
          status: 'aktiv',
          emri: 'ALBXYN',
          version: '1.0.0',
          platforma: 'Cloudflare Workers',
          mesazhi: 'Asistenti inteligjent në gjuhën shqipe'
        }),
        {
          headers: {
            'Content-Type': 'application/json',
            ...corsHeaders
          }
        }
      );
    }

    // 404 for unknown routes
    return new Response(
      JSON.stringify({ 
        gabim: 'Kjo faqe nuk u gjet.',
        rruga: url.pathname 
      }),
      {
        status: 404,
        headers: {
          'Content-Type': 'application/json',
          ...corsHeaders
        }
      }
    );
  }
};

// HTML content for the main page
function getHTML() {
  return `<!DOCTYPE html>
<html lang="sq">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="ALBXYN - Asistenti inteligjent në gjuhën shqipe">
    <title>ALBXYN - Pyet Pyetje në Shqipe</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #333;
            line-height: 1.6;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }

        .container {
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            max-width: 700px;
            width: 100%;
            overflow: hidden;
        }

        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
        }

        .logo {
            font-size: 2.8em;
            font-weight: 900;
            margin-bottom: 10px;
            letter-spacing: 2px;
        }

        .subtitle {
            font-size: 1.1em;
            opacity: 0.95;
            font-weight: 300;
        }

        .main {
            padding: 40px;
        }

        .input-area {
            margin-bottom: 30px;
        }

        .input-label {
            display: block;
            font-size: 0.95em;
            font-weight: 600;
            color: #333;
            margin-bottom: 12px;
        }

        .input-group {
            display: flex;
            gap: 10px;
        }

        .question-input {
            flex: 1;
            padding: 14px 18px;
            border: 2px solid #e0e0e0;
            border-radius: 10px;
            font-size: 1em;
            font-family: inherit;
            transition: all 0.3s ease;
        }

        .question-input:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .ask-button {
            padding: 14px 28px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            border: none;
            border-radius: 10px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 0.95em;
            white-space: nowrap;
        }

        .ask-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        .ask-button:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            transform: none;
        }

        .response-area {
            min-height: 150px;
            margin-top: 30px;
            padding-top: 30px;
            border-top: 2px solid #f0f0f0;
        }

        .response-header {
            font-size: 0.95em;
            color: #667eea;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 15px;
            opacity: 0;
            animation: slideDown 0.3s ease forwards;
        }

        .response-text {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            line-height: 1.8;
            color: #333;
            white-space: pre-wrap;
            word-wrap: break-word;
            border-left: 4px solid #667eea;
            animation: slideUp 0.3s ease;
        }

        .error-message {
            background: #fee;
            border: 2px solid #f88;
            color: #c00;
            padding: 16px 20px;
            border-radius: 10px;
            margin-top: 20px;
            animation: shake 0.3s ease;
        }

        .loader {
            display: inline-block;
            width: 20px;
            height: 20px;
            border: 3px solid #f3f3f3;
            border-top: 3px solid #667eea;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }

        .empty-state {
            color: #999;
            text-align: center;
            padding: 20px;
            font-size: 0.95em;
        }

        .info-box {
            background: #f0f4ff;
            border-left: 4px solid #667eea;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 30px;
            font-size: 0.9em;
            color: #555;
            line-height: 1.7;
        }

        @media (max-width: 600px) {
            .header {
                padding: 30px 20px;
            }

            .logo {
                font-size: 2em;
            }

            .subtitle {
                font-size: 1em;
            }

            .main {
                padding: 25px;
            }

            .input-group {
                flex-direction: column;
            }

            .question-input,
            .ask-button {
                width: 100%;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">ALBXYN</div>
            <p class="subtitle">Asistenti Inteligjent në Gjuhën Shqipe</p>
        </div>

        <div class="main">
            <div class="info-box">
                💡 Pyet pyetje në shqipe dhe merr përgjigje të menjëhershme nga AI. Asistenti do të përgjigjet ekskluzivisht në shqipe. Hosted on Cloudflare Workers ⚡
            </div>

            <div class="input-area">
                <label class="input-label">Pyetja juaj:</label>
                <div class="input-group">
                    <input
                        type="text"
                        id="pyetja"
                        class="question-input"
                        placeholder="Shkruani pyetjen tuaj në shqipe..."
                        autocomplete="off"
                    >
                    <button id="butoniPyet" class="ask-button">Pyet AI-në</button>
                </div>
            </div>

            <div class="response-area">
                <div id="pergjigjaContainer" style="display: none;">
                    <div class="response-header">Përgjigja:</div>
                    <div id="pergjigjaText" class="response-text"></div>
                </div>
                <div id="bosPergjigjja" class="empty-state">
                    Përgjigja do të shfaqet këtu...
                </div>
                <div id="errorBox" class="error-message" style="display: none;"></div>
            </div>
        </div>
    </div>

    <script>
        // === CONSTANTS ===
        const PYETJA_INPUT = document.getElementById('pyetja');
        const BUTONI_PYET = document.getElementById('butoniPyet');
        const PERGJIGJJA_CONTAINER = document.getElementById('pergjigjaContainer');
        const PERGJIGJJA_TEXT = document.getElementById('pergjigjaText');
        const BOS_PERGJIGJJA = document.getElementById('bosPergjigjja');
        const ERROR_BOX = document.getElementById('errorBox');

        // === EVENT LISTENERS ===
        BUTONI_PYET.addEventListener('click', pyetAI);
        PYETJA_INPUT.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') pyetAI();
        });

        // === MAIN FUNCTION ===
        async function pyetAI() {
            const pyetja = PYETJA_INPUT.value.trim();

            // Validate
            if (!pyetja) {
                shfaqError('Lutemi shkruani një pyetje!');
                return;
            }

            // Hide previous error
            fshihError();

            // Enable loading state
            BUTONI_PYET.disabled = true;
            BUTONI_PYET.innerHTML = '<span class="loader"></span> Po përpunoi...';
            BOS_PERGJIGJJA.style.display = 'none';
            PERGJIGJJA_CONTAINER.style.display = 'none';

            try {
                const response = await fetch('/api/chat', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ pyetja: pyetja })
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.gabim || \`Gabim: \${response.status}\`);
                }

                shfaqPergjigjje(data.përgjigja);
                PYETJA_INPUT.value = '';

            } catch (error) {
                console.error('Error:', error);
                shfaqError('⚠️ ' + error.message);
            } finally {
                BUTONI_PYET.disabled = false;
                BUTONI_PYET.textContent = 'Pyet AI-në';
            }
        }

        // === SHOW RESPONSE ===
        function shfaqPergjigjje(pergjigjja) {
            PERGJIGJJA_TEXT.textContent = pergjigjja;
            PERGJIGJJA_CONTAINER.style.display = 'block';
            BOS_PERGJIGJJA.style.display = 'none';
        }

        // === SHOW ERROR ===
        function shfaqError(mesazhi) {
            ERROR_BOX.textContent = mesazhi;
            ERROR_BOX.style.display = 'block';
        }

        // === HIDE ERROR ===
        function fshihError() {
            ERROR_BOX.style.display = 'none';
        }

        // === AUTO-FOCUS ===
        PYETJA_INPUT.focus();
    </script>
</body>
</html>`;
}