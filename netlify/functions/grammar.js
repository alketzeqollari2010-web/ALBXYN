const grammarLessons = [
  {
    title: 'Emrat (Nouns)',
    description: 'Emrat në shqipe kanë gjini - mashkullore dhe femërore',
    example: 'Djalë (boy) - mashkullor, Vajzë (girl) - femëror',
    tips: 'Mblidhja shtohet me -a ose -ë',
  },
  {
    title: 'Adektivat (Adjectives)',
    description: 'Adektivat përshkruajnë emrat dhe bien në pajtim me to',
    example: 'Djalë i mirë, Vajzë e mirë',
    tips: 'Adektivat ndryshojnë sipas gjinisë dhe numrit',
  },
  {
    title: 'Përputhja e kakofonive (Vowel Harmony)',
    description: 'Shqipja ka harmoninë zanore',
    example: 'i/e, u/o ndryshojnë sipas kontekstit',
    tips: 'Ky parim ndikon në formimin e formave gramatikore',
  },
  {
    title: 'Rasësa (Cases)',
    description: 'Shqipja ka 5 rasë: kallëzore, gjinore, dhashore, kallzore dhe lejore',
    example: 'Nënpermë: Ai, Atij, Atie, At, Ati',
    tips: 'Rasësa ndryshojnë sipas funksionit në fjali',
  },
  {
    title: 'Konjugimi i Fojevs (Verb Conjugation)',
    description: 'Fojet ndryshojnë sipas personas dhe kohës',
    example: 'Unë jam, Ti je, Ai/Ajo është',
    tips: 'Koha në shqipe: e tashmja, e shkuara, e ardhura',
  },
  {
    title: 'Numrat (Numbers)',
    description: 'Numrat numrorë dhe rendorë',
    example: 'Një, Dy, Tre... Parë, Dytë, Tretë...',
    tips: 'Mblidhja nuk zbatohet drejtpërdrejtë për numrat',
  },
  {
    title: 'Emrat Pronorë (Pronouns)',
    description: 'Zëvendëson emrat në fjali',
    example: 'Unë, Ti, Ai/Ajo, Ne, Ju, Ata/Ato',
    tips: 'Ndryshojnë sipas rasës',
  },
  {
    title: 'Paragitje (Prepositions)',
    description: 'Paragitje lidhin emrat me emra ose fojet',
    example: 'Në, Nën, Mbi, Përpara, Pas, Përballë',
    tips: 'Ndryshojnë rasën e emrit',
  },
];

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ ok: true }),
    };
  }

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      mesimet: grammarLessons,
      totali: grammarLessons.length,
    }),
  };
};
