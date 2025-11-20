const express = require("express");
const router = express.Router();

const classify = require("../services/ministryClassifier");
const sentiment = require("../services/sentiment");
const store = require("../data/store");

// simple similarity check
function textSimilarity(a, b) {
  a = a.toLowerCase();
  b = b.toLowerCase();

  let score = 0;
  const words = a.split(" ").filter(w => w.length > 4);

  words.forEach(w => {
    if (b.includes(w)) score++;
  });

  return score / words.length; // percentage
}

router.post("/", (req, res) => {
  const { text } = req.body;

  if (!text || text.trim().length < 5) {
    return res.json({ success: false, message: "Invalid text" });
  }

  // 1. Ministry detection
  const ministry = classify(text);

  // 2. Sentiment detection
  const senti = sentiment(text);

  // 3. Fake News Check (compare with scraped articles)
  let bestMatch = 0;

  store.news.forEach((n) => {
    const combined = (n.title + " " + n.summary + " " + n.content).toLowerCase();
    const sim = textSimilarity(text, combined);
    if (sim > bestMatch) bestMatch = sim;
  });

  const isReal = bestMatch > 0.30; // 30% similarity is enough

  return res.json({
    success: true,
    ministry,
    sentiment: senti,
    verification: isReal ? "Real / Verified" : "Likely Fake / Unverified",
    matchScore: bestMatch,
  });
});

module.exports = router;
