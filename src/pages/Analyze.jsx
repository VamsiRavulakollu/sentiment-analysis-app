import { useState } from "react";
import { analyzeSentiment } from "../utils/sentiment";
import * as XLSX from "xlsx";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#22c55e", "#ef4444", "#64748b"];

export default function Analyze() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const [fileResults, setFileResults] = useState([]);
  const [summary, setSummary] = useState(null);

  const userEmail = localStorage.getItem("userEmail");
  const STORAGE_KEY = `reviews_${userEmail}`;

  /* ================= SINGLE TEXT ================= */
  const handleAnalyze = () => {
    if (!text.trim()) return;

    setLoading(true);
    setTimeout(() => {
      const sentimentResult = analyzeSentiment(text);
      setResult(sentimentResult);

      // Save text review to history
      const historyItem = {
        review: text,
        sentiment: sentimentResult.label,
        confidence: sentimentResult.confidence,
        date: new Date().toLocaleString(),
      };

      const existing =
        JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([historyItem, ...existing])
      );

      setLoading(false);
    }, 600);
  };

  /* ================= FILE UPLOAD ================= */
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = evt.target.result;
      const workbook = XLSX.read(data, { type: "binary" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(sheet);

      let positive = 0,
        negative = 0,
        neutral = 0;

      const analyzed = rows.map((row, index) => {
        const reviewText = row.review || "";
        const res = analyzeSentiment(reviewText);

        if (res.label === "Positive") positive++;
        else if (res.label === "Negative") negative++;
        else neutral++;

        return {
          id: index + 1,
          review: reviewText,
          sentiment: res.label,
          confidence: res.confidence,
        };
      });

      setFileResults(analyzed);
      setSummary({
        total: analyzed.length,
        positive,
        negative,
        neutral,
      });
    };

    reader.readAsBinaryString(file);
  };

  /* ================= SAVE FILE RESULTS TO HISTORY ================= */
  const saveFileResultsToHistory = () => {
    if (!fileResults.length) {
      alert("No file results to save.");
      return;
    }

    const existing =
      JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    const formatted = fileResults.map((r) => ({
      review: r.review,
      sentiment: r.sentiment,
      confidence: r.confidence,
      date: new Date().toLocaleString(),
    }));

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...formatted, ...existing])
    );

    alert("File analysis saved to History successfully ✅");
  };

  /* ================= DOWNLOAD FILE RESULTS ================= */
  const downloadResults = () => {
    const worksheet = XLSX.utils.json_to_sheet(fileResults);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Results");
    XLSX.writeFile(workbook, "sentiment_results.xlsx");
  };

  const pieData = summary
    ? [
        { name: "Positive", value: summary.positive },
        { name: "Negative", value: summary.negative },
        { name: "Neutral", value: summary.neutral },
      ]
    : [];

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center px-4 py-10">
      <div className="bg-white w-full max-w-6xl p-10 rounded-xl shadow border space-y-12">

        {/* HEADER */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-800">
            Sentiment Analysis
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Analyze customer feedback or upload Excel / CSV files
          </p>
        </div>

        {/* TEXT INPUT */}
        <div className="space-y-4">
          <textarea
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter customer feedback..."
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full h-11 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700"
          >
            {loading ? "Analyzing…" : "Analyze Text"}
          </button>
        </div>

        {/* SINGLE TEXT RESULT */}
        {result && (
          <div
            className={`p-5 rounded-lg text-center border ${
              result.label === "Positive"
                ? "bg-green-50 border-green-300 text-green-700"
                : result.label === "Negative"
                ? "bg-red-50 border-red-300 text-red-700"
                : "bg-gray-50 border-gray-300 text-gray-700"
            }`}
          >
            <h3 className="text-lg font-semibold mb-1">
              Text Analysis Result
            </h3>
            <p>
              Sentiment: <b>{result.label}</b>
            </p>
            <p className="text-sm">
              Confidence: <b>{result.confidence}%</b>
            </p>
          </div>
        )}

        {/* FILE UPLOAD */}
        <div className="border-t pt-8 space-y-4">
          <h3 className="font-semibold text-center">
            Upload Excel / CSV File
          </h3>

          <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 transition">
            <svg
              className="w-10 h-10 text-slate-500 mb-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16V4a1 1 0 011-1h8a1 1 0 011 1v12m-5-4l-3 3m0 0l-3-3m3 3V8"
              />
            </svg>

            <p className="text-sm text-slate-600">
              Click to upload or drag & drop
            </p>
            <p className="text-xs text-slate-400">
              Excel / CSV files only
            </p>

            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* FILE SUMMARY */}
        {summary && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="w-full h-[260px]">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius="70%"
                    label
                  >
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="top" />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3 text-sm">
              <h3 className="text-lg font-semibold">
                File Analysis Summary
              </h3>
              <p><b>Total:</b> {summary.total}</p>
              <p><b>Positive:</b> {summary.positive}</p>
              <p><b>Negative:</b> {summary.negative}</p>
              <p><b>Neutral:</b> {summary.neutral}</p>

              <div className="flex flex-col gap-3 pt-3">
                <button
                  onClick={downloadResults}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Download Results (Excel)
                </button>

                <button
                  onClick={saveFileResultsToHistory}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Save File Results to History
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FILE RESULT TABLE */}
        {fileResults.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-center text-slate-800">
              Analyzed File Results
            </h3>
            <p className="text-sm text-center text-slate-500">
              Review-wise sentiment analysis from uploaded file
            </p>

            <div className="overflow-x-auto">
              <table className="min-w-[700px] w-full text-sm border">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="border p-2">#</th>
                    <th className="border p-2">Review</th>
                    <th className="border p-2">Sentiment</th>
                    <th className="border p-2">Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  {fileResults.map((row) => (
                    <tr key={row.id}>
                      <td className="border p-2">{row.id}</td>
                      <td className="border p-2">{row.review}</td>
                      <td className="border p-2">{row.sentiment}</td>
                      <td className="border p-2">{row.confidence}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
