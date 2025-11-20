const store = require('../data/store');
const scraper = require('../services/newsScraper');
const classify = require('../services/ministryClassifier');
const sentiment = require('../services/sentiment');
const sendAlert = require('../services/emailService');

exports.fetchAndStore = async (req, res)=>{
  const items = await scraper.scrapeAll();
  const saved = [];

  for(const item of items){
    if(store.news.find(n=>n.url===item.url)) continue;

    const combined = item.title + ' ' + (item.summary||'') + ' ' + (item.content||'');
    const ministry = classify(combined);
    const senti = sentiment(combined);

    const doc = {
      id: Date.now() + Math.random(),
      title: item.title,
      summary: item.summary,
      content: item.content,
      url: item.url,
      source: item.source,
      language: item.language || 'en',
      ministry,
      sentiment: senti,
      publishedAt: item.publishedAt || new Date()
    };

    store.news.push(doc);
    saved.push(doc);

    if(senti.negative > senti.positive){
      sendAlert(ministry, doc);
    }
  }

  res.json({ success:true, saved });
};

exports.getNews = async (req, res)=>{
  const { ministry } = req.query;
  let result = store.news;

  if(ministry) result = result.filter(n=>n.ministry===ministry);

  res.json({ success:true, items: result });
};
