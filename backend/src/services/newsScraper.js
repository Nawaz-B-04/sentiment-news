const axios = require("axios");
const xml2js = require("xml2js");
const cheerio = require("cheerio");

async function fetchRSS(url, source) {
  try {
    const { data } = await axios.get(url);
    const json = await xml2js.parseStringPromise(data);

    const items = json.rss.channel[0].item;
    const results = [];

    for (let item of items) {
      const title = item.title?.[0] || "";
      const url = item.link?.[0] || "";
      const description = item.description?.[0] || "";

      // NDTV FULL CONTENT (content:encoded)
      let full = "";
      if (item["content:encoded"]) {
        const encoded = item["content:encoded"][0];
        const $ = cheerio.load(encoded);
        full = $.text();
      }

      results.push({
        title,
        summary: description.replace(/<[^>]+>/g, ""),
        content: full || description,
        url,
        source,
        language: "en",
        publishedAt: item.pubDate ? new Date(item.pubDate[0]) : new Date()
      });
    }

    return results;
  } catch (err) {
    console.log("RSS error", source);
    return [];
  }
}

module.exports.scrapeAll = async () => {
  console.log("Scraping NDTV (full content), IndiaToday, TOI...");

 const feeds = {

  IMDMumbai: "https://mausam.imd.gov.in/mumbai_rss.xml",
  NDTV:"https://feeds.feedburner.com/ndtvnews-full", 
  IndiaToday: "https://www.indiatoday.in/rss/home", 
  TimesOfIndia: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms",
  // Marathi Statewide
  Lokmat: "https://www.lokmat.com/maharashtra/rss.xml",
  Sakal: "https://www.esakal.com/rss.xml",
  MaharashtraTimes: "https://maharashtratimes.com/rssfeedstopstories.cms",
  Zee24Taas: "https://zeenews.india.com/marathi/rss.xml",
  ABPMajha: "https://marathi.abplive.com/home/feed",
  TV9Marathi: "https://www.tv9marathi.com/feed",

  // City Specific
  LokmatPune: "https://www.lokmat.com/pune/rss.xml",
  LokmatMumbai: "https://www.lokmat.com/mumbai/rss.xml",
  LokmatNagpur: "https://www.lokmat.com/nagpur/rss.xml",
  SakalPune: "https://www.esakal.com/pune/rss.xml",
  SakalMumbai: "https://www.esakal.com/mumbai/rss.xml",

  // English Local Maharashtra
  PuneMirror: "https://punemirror.com/rssfeed",
  MumbaiMirror: "https://mumbaimirror.indiatimes.com/rssfeedcms.cms",
  HTPune: "https://www.hindustantimes.com/rss/cities/pune/rssfeed.xml",
  HTMumbai: "https://www.hindustantimes.com/rss/cities/mumbai/rssfeed.xml",
  IEMumbai: "https://indianexpress.com/section/cities/mumbai/feed/",
  IEPune: "https://indianexpress.com/section/cities/pune/feed/",

  // Hyperlocal
  PunePulse: "https://www.punepulse.in/feed/",
  PunekarNews: "https://www.punekarnews.in/feed/",
  MumbaiLive: "https://www.mumbailive.com/feed/news",
  NagpurToday: "https://www.nagpurtoday.in/feed/",

  // Govt / Police / Civic
  CMO: "https://nitter.net/CMOMaharashtra/rss",
  MumbaiPolice: "https://nitter.net/MumbaiPolice/rss",
  PunePolice: "https://nitter.net/PuneCityPolice/rss",
  PMC: "https://www.pmc.gov.in/en/press-release/rss.xml",
  BMC: "https://mcgm.gov.in/irj/go/km/docs/rss.xml",

  // Weather
  
};


  let all = [];

  for (const source in feeds) {
    const list = await fetchRSS(feeds[source], source);
    all = all.concat(list);
  }

  console.log("Scraped articles:", all.length);
  return all;
};
