import React, { useState } from "react";
import axios from "axios";

const NewsCard = ({ item }) => {
  const [summary, setSummary] = useState("");
  const [open, setOpen] = useState(false);

  // Summarize handler
  async function summarize() {
    setOpen(true);
    setSummary("⏳ Generating summary...");

    try {
      const res = await axios.post("http://localhost:5000/api/summarize", {
        text: item.content || item.summary || item.title,
        model: "gpt",
      });

      setSummary(res.data.summary);
    } catch (err) {
      console.error(err);
      setSummary("❌ Failed to summarize.");
    }
  }

  return (
    <>
      {/* --- CARD UI --- */}
      <div className="news-card">
        <h2 className="news-title">{item.title}</h2>

        <p className="news-summary">{item.summary}</p>

        <p className="news-ministry">Ministry: {item.ministry || "General"}</p>

        <p className="news-sentiment">
          Sentiment:
          <span
            className={
              item.sentiment.score > 0
                ? "sentiment-positive"
                : item.sentiment.score < 0
                ? "sentiment-negative"
                : "sentiment-neutral"
            }
          >
            {" "}
            {item.sentiment.score > 0
              ? "Positive"
              : item.sentiment.score < 0
              ? "Negative"
              : "Neutral"}
          </span>
        </p>

        <p className="news-source">Source: {item.source}</p>

        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="news-link"
        >
          🔗 Read Full Article
        </a>

        {/* Summarize Button */}
        <button className="summarize-btn" onClick={summarize}>
          ✨ Summarize
        </button>
      </div>

      {/* --- SUMMARY MODAL --- */}
      {open && (
        <div className="summary-modal">
          <div className="summary-content">
            {/* small round close button */}
            <button className="close-btn" onClick={() => setOpen(false)}>
              ✕
            </button>

            <h3>AI Summary</h3>

            <pre>{summary}</pre>
          </div>
        </div>
      )}

      {/* INLINE CSS */}
      <style>{`
        .news-card {
          background: rgba(255, 255, 255, 0.8);
          padding: 20px;
          border-radius: 16px;
          border: 1px solid #e5e7eb;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
          backdrop-filter: blur(8px);
          margin-bottom: 20px;
          transition: 0.3s ease;
        }

        .news-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 26px rgba(0,0,0,0.15);
        }

        .news-title {
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
        }

        .news-summary {
          font-size: 15px;
          color: #475569;
          margin: 12px 0;
        }

        .news-ministry {
          font-weight: bold;
          color: #1e3a8a;
        }

        .sentiment-positive { color: #16a34a; font-weight: bold; }
        .sentiment-negative { color: #dc2626; font-weight: bold; }
        .sentiment-neutral  { color: #6b7280; font-weight: bold; }

        .news-source {
          font-size: 13px;
          color: #6b7280;
          margin-top: 6px;
        }

        .news-link {
          display: inline-block;
          margin-top: 10px;
          color: #2563eb;
          font-weight: 700;
        }
        .news-link:hover { text-decoration: underline; }

        .summarize-btn {
          margin-top: 14px;
          width: 100%;
          padding: 10px 18px;
          background: linear-gradient(90deg, #0b5cff, #1e80ff);
          color: white;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          font-weight: 700;
          transition: 0.3s ease;
        }

        .summarize-btn:hover {
          transform: translateY(-3px);
          background: linear-gradient(90deg, #084dcc, #0b5cff);
        }

        /* MODAL */
        .summary-modal {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: rgba(0,0,0,0.45);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 3000;
        }

        .summary-content {
          position: relative;
          background: #ffffff;
          width: 75%;
          max-width: 650px;
          padding: 28px;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.18);
          border: 1px solid #e2e8f0;
          animation: fadeIn 0.35s ease;
        }

        .summary-content h3 {
          font-size: 24px;
          font-weight: 800;
          color: #1e3a8a;
          text-align: center;
          margin-bottom: 16px;
        }

        /* Summary text */
        .summary-content pre {
          background: #f8fafc;
          padding: 18px;
          border-radius: 14px;
          font-size: 16px;
          line-height: 1.55;
          color: #334155;
          font-family: "Inter", "Segoe UI", sans-serif;
          border: 1px solid #e2e8f0;
          max-height: 380px;
          overflow-y: auto;
          white-space: pre-wrap;
          box-shadow: inset 0 1px 6px rgba(0,0,0,0.06);
        }

        /* 🔥 Small Round Close Button */
        .close-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          background: #ef4444;
          color: white;
          border: none;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          font-size: 14px;
          font-weight: bold;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: 0.25s ease;
        }

        .close-btn:hover {
          background: #d32f2f;
          transform: scale(1.1);
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.92); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  );
};

export default NewsCard;
