import React, { useState } from "react";
import axios from "axios";
import "../styles.css";

export default function Summarizer() {
  const [text, setText] = useState("");
  const [model, setModel] = useState("gpt");
  const [result, setResult] = useState("");

  async function summarize() {
    if (!text.trim()) return alert("Enter valid text!");

    const res = await axios.post("http://localhost:5000/api/summarize", {
      text,
      model,
    });

    setResult(res.data.summary);
  }

  return (
    <div className="analyze-container">
      <h1 className="analyze-title">AI News Summarizer</h1>

      {/* Input box */}
      <textarea
        className="analyze-textarea"
        rows="7"
        placeholder="Paste news article here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* Model Selection */}
      <select
        className="analyze-textarea"
        value={model}
        onChange={(e) => setModel(e.target.value)}
      >
        <option value="gpt">GPT (Best Quality)</option>
        <option value="pegasus">Pegasus</option>
        <option value="t5">T5</option>
      </select>

      {/* Submit */}
      <button className="analyze-btn" onClick={summarize}>
        Summarize
      </button>

      {/* Result */}
      {result && (
        <div className="analysis-box">
          <h2>Summary Output</h2>
          <pre style={{ whiteSpace: "pre-wrap" }}>{result}</pre>
        </div>
      )}
    </div>
  );
}
