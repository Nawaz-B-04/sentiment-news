// services/factcheck.js
const axios = require("axios");

async function factCheckQuery(text) {
  if (!process.env.GOOGLE_API_KEY) return []; // not configured
  try {
    const url = `https://factchecktools.googleapis.com/v1alpha1/claims:search?key=${process.env.GOOGLE_API_KEY}`;
    // Google expects parameters in body; easier is to call via axios.post, but we'll use GET with query param 'query'
    const resp = await axios.get(url + `&query=${encodeURIComponent(text)}`);
    if (resp.data && resp.data.claims) {
      // return claim texts and verdicts (if available)
      return resp.data.claims.map(c => ({
        text: c.text || "",
        claimant: c.claimant || "",
        claimReview: c.claimReview || []
      }));
    }
    return [];
  } catch (err) {
    console.warn("FactCheck API error:", err.message);
    return [];
  }
}

module.exports = { factCheckQuery };
