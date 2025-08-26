// App.jsx
import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

const handleSummarize = async () => {
  try {
setLoading(true)
  const res = await fetch("/api/summarize", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: input }),
  });
  const data = await res.json();
  setSummary(data.summary)
  } catch (err) {
    console.log("error", err);
  }
};

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "0 auto" }}>
      <h1>🧠 AI Note Summarizer</h1>
      <textarea
        rows={10}
        placeholder="Paste your notes here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: "100%", marginBottom: 10 }}
      />
      <button onClick={handleSummarize} disabled={loading}>
        {loading ? "Summarizing..." : "Summarize"}
      </button>
      <h2>Summary:</h2>
      <p>{summary}</p>
    </div>
  );
}

export default App;
