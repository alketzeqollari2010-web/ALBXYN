const phrases = [
  { sq: 'Si jesh?', en: 'How are you?', type: 'Greeting' },
  { sq: 'Përshëndetje!', en: 'Hello!', type: 'Greeting' },
  { sq: 'Lamtumirë!', en: 'Goodbye!', type: 'Greeting' },
  { sq: 'Sot është ditë e bukur.', en: 'Today is a beautiful day.', type: 'Weather' },
  { sq: 'Unë jam shumë i lumtur.', en: 'I am very happy.', type: 'Emotions' },
  { sq: 'Nuk e kuptova.', en: 'I didn\'t understand.', type: 'Communication' },
  { sq: 'A mund të më ndihmosh?', en: 'Can you help me?', type: 'Request' },
  { sq: 'Faleminderit shumë!', en: 'Thank you very much!', type: 'Politeness' },
  { sq: 'I përkas Shqipërisë.', en: 'I am from Albania.', type: 'Personal' },
  { sq: 'Emri im është...', en: 'My name is...', type: 'Personal' },
  { sq: 'Çfarë është kjo?', en: 'What is this?', type: 'Questions' },
  { sq: 'Ku është banesa juaj?', en: 'Where is your house?', type: 'Questions' },
  { sq: 'Unë jam i nxënës.', en: 'I am a student.', type: 'Personal' },
  { sq: 'Shqipja është gjuhë e bukur.', en: 'Albanian is a beautiful language.', type: 'General' },
  { sq: 'E adhurojmë kulturën tonë.', en: 'We love our culture.', type: 'General' },
];

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ ok: true }),
    };
  }

  const { type } = event.queryStringParameters || {};
  let filtered = phrases;
  
  if (type) {
    filtered = phrases.filter(p => p.type === type);
  }

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      frazat: filtered,
      totali: filtered.length,
      types: [...new Set(phrases.map(p => p.type))],
    }),
  };
};
