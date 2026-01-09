const proverbs = [
  { sq: 'Ujku nuk ha ujkun', en: 'The wolf doesn\'t eat the wolf', category: 'Solidarity' },
  { sq: 'Puna e pëndë nuk duhet bërë me përpunim', en: 'Work of feathers should not be done with haste', category: 'Patience' },
  { sq: 'Më mirë një ditë si luan sesa njëqind ditë si deleje', en: 'Better one day as a lion than a hundred days as sheep', category: 'Courage' },
  { sq: 'Ai që shkon ngadalë, shkon larg', en: 'He who goes slowly, goes far', category: 'Perseverance' },
  { sq: 'Dhëndri i madh, burrë i vogël', en: 'Great groom, small man', category: 'Humility' },
  { sq: 'Nëse nuk ke rrexh as në qiell nuk ke burrëri', en: 'If you don\'t have courage, you have nothing', category: 'Courage' },
  { sq: 'Zjarri dhe uji nuk mund të miqësohen', en: 'Fire and water cannot befriend', category: 'Contradiction' },
  { sq: 'Koka e zhurmës e di kur të heshtin', en: 'The leader of noise knows when to be silent', category: 'Wisdom' },
  { sq: 'Shumë gatë të vëmendshme kan humbur minin', en: 'Many careful gates have lost their treasure', category: 'Vigilance' },
  { sq: 'Nëse dëshiron të jesh i respektuar, respekto të tjerët', en: 'If you want to be respected, respect others', category: 'Respect' },
  { sq: 'Goja është shtëpi e të fshehturave', en: 'The mouth is the house of secrets', category: 'Discretion' },
  { sq: 'I vërtetë është më i çmuar se ari', en: 'Truth is more precious than gold', category: 'Honesty' },
];

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ ok: true }),
    };
  }

  const { category } = event.queryStringParameters || {};
  let filtered = proverbs;
  
  if (category) {
    filtered = proverbs.filter(p => p.category === category);
  }

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      proverba: filtered,
      totali: filtered.length,
      categories: [...new Set(proverbs.map(p => p.category))],
    }),
  };
};
