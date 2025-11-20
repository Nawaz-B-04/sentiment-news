import React, { useState } from "react";
import axios from "axios";
import "../styles.css";
import CircleScoreChart from "../components/CircleScoreChart";

const Analyze = () => {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const analyzeNews = async () => {
    if (!text.trim()) return alert("Please enter some text!");

    try {
      const response = await axios.post("http://localhost:5000/api/analyze", {
        text,
      });

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Error analyzing news");
    }
  };

  return (
    <div className="analyze-wrapper">

      {/* LEFT SIDE - INPUT BOX */}
      <div className="analyze-left">
        <h1 className="analyze-title">Custom News Analyzer</h1>

        <textarea
          className="analyze-textarea"
          rows="12"
          placeholder="Paste or type a news article here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={analyzeNews} className="analyze-btn">
          Analyze News
        </button>
      </div>

      {/* RIGHT SIDE - RESULT PANEL */}
      <div className="analyze-right">
        {result && result.success && (
          <div className="analysis-box">

            <h2 className="analysis-heading">Analysis Result</h2>

            {/* Circular Score Chart */}
            <CircleScoreChart
              score={Number((result.matchScore * 100).toFixed(1))}
            />

            <p className="analysis-item">
              <strong>Ministry:</strong>{" "}
              <span className="analysis-ministry">{result.ministry}</span>
            </p>

            <p className="analysis-item">
              <strong>Sentiment:</strong>{" "}
              <span
                className={
                  result.sentiment.score > 0
                    ? "sentiment-positive"
                    : result.sentiment.score < 0
                    ? "sentiment-negative"
                    : "sentiment-neutral"
                }
              >
                {result.sentiment.score > 0
                  ? "Positive"
                  : result.sentiment.score < 0
                  ? "Negative"
                  : "Neutral"}
              </span>
            </p>

            <p className="analysis-item">
              <strong>Verification:</strong>{" "}
              <span
                className={
                  result.verification.includes("Real")
                    ? "text-real"
                    : "text-fake"
                }
              >
                {result.verification}
              </span>
            </p>

          </div>
        )}
      </div>

    </div>
  );
};

export default Analyze;
