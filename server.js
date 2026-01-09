// ALBXYN - Server Backend
// Serveri Express për trajtimin e kërkesave AI dhe komunikimin me OpenAI API

const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const aplikacioni = express();
const PORTA = process.env.PORTA || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// Middleware-t
aplikacioni.use(cors());
aplikacioni.use(express.json());
aplikacioni.use(express.static('public'));

// Kontrollo nëse API Key ekziston (vetëm paralajmërim — mos nxirrut build-i)
if (!OPENAI_API_KEY) {
  console.warn('⚠️ Paralajmërim: OPENAI_API_KEY nuk është vendosur. Në prodhim vendosni këtë si Environment Variable në platformën tuaj (Netlify/Render/Vercel).');
  // Nuk bëjmë process.exit(1) sepse Netlify/CI nuk duhet të pritet të ekzekutojë serverin gjatë build.
}

// Endpoint: Përshëndetje dhe status
aplikacioni.get('/api/statusi', (req, res) => {
  res.json({
    status: 'aktiv',
    emri: 'ALBXYN',
    version: '1.0.0',
    mesazhi: 'Asistenti inteligjent në gjuhën shqipe'
  });
});

// Endpoint: Pyet AI-në
aplikacioni.post('/api/chat', async (req, res) => {
  try {
    const { pyetja } = req.body;

    // Valido inputin
    if (!pyetja || pyetja.trim().length === 0) {
      return res.status(400).json({
        gabim: 'Pyetja nuk mund të jetë boshe. Lutemi shkruani një pyetje të vlefshme.'
      });
    }

    if (pyetja.length > 2000) {
      return res.status(400).json({
        gabim: 'Pyetja është shumë e gjatë. Maksimumi është 2000 karaktere.'
      });
    }

    // Dërgoje kërkesën në OpenAI API
    const përgjigja = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'Ti je ALBXYN, një asistent inteligjent i shkruar në gjuhën shqipe. Përgjigju gjithmonë në shqipe, me qartësi dhe saktësi. Mos përdor gjuhë të tjera përveç shqipes. Jep përgjigje të strukturuara, të rëndësishme dhe të sakta.'
          },
          {
            role: 'user',
            content: pyetja
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    // Nxirr përgjigjen
    const përgjigjAI = përgjigja.data.choices[0].message.content;

    res.json({
      përgjigja: përgjigjAI,
      statusi: 'sukses'
    });

  } catch (gabim) {
    console.error('Gabim në /api/chat:', gabim.message);

    // Trajtimi i gabimeve specifike
    if (gabim.response?.status === 401) {
      return res.status(401).json({
        gabim: 'Gabim në autentifikimin e OpenAI. Kontrollo API Key-in tuaj.'
      });
    }

    if (gabim.response?.status === 429) {
      return res.status(429).json({
        gabim: 'Shumë kërkesa. Përpiquni më vonë.'
      });
    }

    if (gabim.code === 'ECONNREFUSED') {
      return res.status(503).json({
        gabim: 'Nuk mund të lidhu me OpenAI. Kontrolloni lidhjen tuaj në internet.'
      });
    }

    res.status(500).json({
      gabim: 'Ndodhi një gabim. Përpiquni përsëri më vonë.'
    });
  }
});

// Endpoint: Trajtimi i kërkesave të palinduara
aplikacioni.use((req, res) => {
  res.status(404).json({
    gabim: 'Kjo faqe nuk u gjet.'
  });
});

// Fillo serverin
aplikacioni.listen(PORTA, () => {
  console.log(`\n✅ ALBXYN-i po punon në http://localhost:${PORTA}`);
  console.log(`📝 Endpoint: POST http://localhost:${PORTA}/api/chat`);
  console.log(`📊 Status: GET http://localhost:${PORTA}/api/statusi\n`);
});
