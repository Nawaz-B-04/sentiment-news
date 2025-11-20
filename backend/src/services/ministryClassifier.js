module.exports = function classifyMinistry(text = "") {
  if (!text) return "General";

  text = text.toLowerCase();

  const ministries = {
    "Finance": [
      "economy","gdp","budget","inflation","rupee","tax","income tax","fiscal",
      "banking","rbi","economic","trade","loan","finance","stock market"
    ],

    "Health": [
      "health","virus","outbreak","disease","covid","vaccination","hospital",
      "infection","medical","doctors","patients","healthcare","who"
    ],

    "Agriculture": [
      "farmers","crop","agriculture","agri","fertilizer","pesticide","harvest",
      "mandi","farming","rural economy"
    ],

    "Education": [
      "education","school","schools","college","university","exam","students",
      "ugc","ncrt","syllabus","scholarship"
    ],

    "Environment": [
      "environment","pollution","climate","forest","wildlife","global warming",
      "rainfall","flood","drought","cyclone","weather"
    ],

    "Defence": [
      "army","navy","air force","military","missile","border","terror",
      "indian army","bsf","drdo","security threat","counter terror"
    ],

    "Home Affairs": [
      "police","crime","law and order","security","border security",
      "internal security","naxal","riots","citizenship","prison","judicial"
    ],

    "External Affairs": [
      "foreign","embassy","diplomatic","international relations","visa",
      "pakistan","china","us india","bilateral","united nations","global ties"
    ],

    "Transport": [
      "highway","road","railway","train","metro","flight","airport","aviation",
      "transport","logistics"
    ],

    "Labour": [
      "workers","labour","wages","employment","unemployment","strike","labour law"
    ],

    "Technology": [
      "technology","tech","it sector","ai","artificial intelligence","cyber",
      "data breach","startup","internet","digital india","software","hardware"
    ],

    "Women and Child Development": [
      "women","child","girl","safety","sexual harassment","domestic violence",
      "nutrition","pregnancy","maternity"
    ],

    "Rural Development": [
      "village","panchayat","rural","gram sabha","pmay","mgnrega","rural housing"
    ]
  };

  let bestMatch = "General";
  let bestScore = 0;

  for (const ministry in ministries) {
    let score = 0;
    ministries[ministry].forEach(keyword => {
      if (text.includes(keyword)) score++;
    });

    if (score > bestScore) {
      bestScore = score;
      bestMatch = ministry;
    }
  }

  return bestMatch;
};
