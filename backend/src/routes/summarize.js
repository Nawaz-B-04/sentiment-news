const express = require("express");
const router = express.Router();
const axios = require("axios");

router.post("/", async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.json({ success: false, message: "Text is required!" });
  }

  try {
    console.log("Using LOCAL Summarizer...");
    const response = await axios.post("http://127.0.0.1:6000/summarize", { text });

    return res.json({
      success: true,
      summary: response.data.summary
    });

  } catch (err) {
    console.log("SUMMARY ERROR:", err.message);
    res.json({
      success: false,
      summary: "⚠️ Summarizer not running. Start python server.",
      error: err.message
    });
  }
});

module.exports = router;
