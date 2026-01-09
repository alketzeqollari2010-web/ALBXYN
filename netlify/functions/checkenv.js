// Funksion verifikimi për ALBXYN
// Kthen nëse variabla OPENAI_API_KEY është e disponueshme (pa e ekspozuar vlerën)

exports.handler = async function(event, context) {
  try {
    const hasKey = !!process.env.OPENAI_API_KEY;
    const konteksti = process.env.CONTEXT || null;

    return {
      statusCode: 200,
      body: JSON.stringify({ hasApiKey: hasKey, context: konteksti })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Gabim në funksionin e verifikimit.' })
    };
  }
};
