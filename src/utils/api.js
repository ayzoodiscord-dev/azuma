const axios = require('axios');

const apis = {
  joke: async () => {
    try {
      const { data } = await axios.get('https://v2.jokeapi.dev/joke/Any?lang=fr&safe-mode&type=twopart');
      if (data.type === 'twopart') return { setup: data.setup, delivery: data.delivery };
      return { setup: data.joke, delivery: '' };
    } catch {
      return { setup: 'Pourquoi les plongeurs plongent-ils toujours en arrière et jamais en avant ?', delivery: 'Parce que sinon ils tombent toujours dans le bateau.' };
    }
  },
  fact: async () => {
    try {
      const { data } = await axios.get('https://uselessfacts.jsph.pl/random.json?language=fr');
      return data.text;
    } catch {
      return 'Le miel ne périme jamais.';
    }
  },
  quote: async () => {
    const quotes = [
      { text: 'Le succès, c’est d’aller d’échec en échec sans perdre son enthousiasme.', author: 'Winston Churchill' },
      { text: 'Croyez en vos rêves et ils se réaliseront peut-être. Croyez en vous et ils se réaliseront sûrement.', author: 'Martin Luther King' },
      { text: 'La seule façon de faire du bon travail est d’aimer ce que vous faites.', author: 'Steve Jobs' },
      { text: 'N’attendez pas d’être heureux pour sourire. Souriez plutôt afin d’être heureux.', author: 'Confucius' },
    ];
    return quotes[Math.floor(Math.random() * quotes.length)];
  },
  meme: async () => {
    try {
      const { data } = await axios.get('https://meme-api.com/gimme');
      return { title: data.title, url: data.url, postLink: data.postLink };
    } catch {
      return { title: 'Meme indisponible', url: 'https://i.imgur.com/default.jpg', postLink: '#' };
    }
  },
  weather: async (city) => {
    try {
      const { data } = await axios.get(`https://wttr.in/${encodeURIComponent(city)}?format=%C|%t|%w|%h`);
      const [condition, temp, wind, humidity] = data.split('|');
      return { condition, temp, wind, humidity };
    } catch {
      return null;
    }
  },
};

module.exports = apis;
