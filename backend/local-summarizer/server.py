from transformers import pipeline
from flask import Flask, request, jsonify

app = Flask(__name__)

print("Loading summarization model...")

# Small 150MB model instead of 1.6GB
summarizer = pipeline("summarization", model="sshleifer/distilbart-cnn-12-6")

@app.route("/summarize", methods=["POST"])
def summarize():
    data = request.json
    text = data.get("text", "")

    if not text:
        return jsonify({"success": False, "summary": ""})

    try:
        result = summarizer(text, max_length=120, min_length=30, do_sample=False)
        return jsonify({"success": True, "summary": result[0]['summary_text']})
    except Exception as e:
        return jsonify({"success": False, "summary": "", "error": str(e)})

if __name__ == "__main__":
    app.run(port=6000)
