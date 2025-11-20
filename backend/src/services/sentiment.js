module.exports = function (text = "") {
  text = text.toLowerCase();

 const positiveWords = [
    "good","growth","positive","improved","success","win",
    "benefit","increase","recovered","safe","record high",
    "boost","development","achievement","progress","surplus",
    "strong","secured","advance","relief","hope","healthy"
  ];

  const negativeWords = [
    "dead","death","killed","murder","crime","violence","attack",
    "accident","injured","injury","casualty","casualties","blast",
    "explosion","bomb","terror","terrorist","naxal","attack","raid",
    "flood","earthquake","fire","burn","collapse","landslide","drought",
    "storm","cyclone","epidemic","pandemic","virus","covid","disease",
    "outbreak","hospitalized","critical","fear","-panic","negative",
    "decline","crisis","loss","scam","fraud","corruption","arrested",
    "charged","probe","investigation","violated","illegal","ban",
    "warning","threat","danger","unsafe","pollution","contamination"
  ];

  let positive = 0;
  let negative = 0;

  positiveWords.forEach(word => {
    if (text.includes(word)) positive++;
  });

  negativeWords.forEach(word => {
    if (text.includes(word)) negative++;
  });

  const score = positive - negative;

  return {
    score,
    positive,
    negative,
    neutral: score === 0 ? 1 : 0
  };
};
