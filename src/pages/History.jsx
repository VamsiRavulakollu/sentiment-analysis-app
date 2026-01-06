import { useEffect, useState } from "react";

const PAGE_SIZE = 25;

export default function History() {
  const [reviews, setReviews] = useState([]);
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const userEmail = localStorage.getItem("userEmail");
  const STORAGE_KEY = userEmail ? `reviews_${userEmail}` : null;

  /* LOAD USER DATA */
  useEffect(() => {
    if (!STORAGE_KEY) return setReviews([]);
    const stored =
      JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    setReviews(stored);
  }, [STORAGE_KEY]);

  /* FILTER */
  const filteredReviews =
    filter === "All"
      ? reviews
      : reviews.filter((r) => r.sentiment === filter);

  /* PAGINATION */
  const totalPages = Math.ceil(filteredReviews.length / PAGE_SIZE);
  const start = (currentPage - 1) * PAGE_SIZE;
  const paginated = filteredReviews.slice(start, start + PAGE_SIZE);

  /* DELETE */
  const deleteReview = (index) => {
    const updated = [...reviews];
    updated.splice(index, 1);
    setReviews(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  /* CLEAR */
  const clearHistory = () => {
    if (!window.confirm("Clear all history?")) return;
    localStorage.removeItem(STORAGE_KEY);
    setReviews([]);
  };

  /* EXPORT */
  const exportCSV = () => {
    const headers = ["Review", "Sentiment", "Confidence", "Date"];
    const rows = reviews.map((r) =>
      [r.review, r.sentiment, r.confidence, r.date].join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "sentiment-history.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  /* SMART PAGE NUMBERS */
  const getPageNumbers = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }

    if (currentPage >= totalPages - 3) {
      return [
        1,
        "...",
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  };

  if (!userEmail) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600">
          Please login to view your history.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center py-12 px-4">
      <div className="w-full max-w-7xl">
        <div className="bg-white rounded-2xl shadow border p-8 space-y-10">

          {/* HEADER */}
          <div className="flex flex-col md:flex-row md:justify-between gap-4">
            <h2 className="text-2xl font-bold">Review History</h2>

            <div className="flex gap-3">
              <ActionButton
                onClick={exportCSV}
                color="blue"
                icon={<DownloadIcon />}
                text="Export CSV"
              />
              <ActionButton
                onClick={clearHistory}
                color="red"
                icon={<TrashIcon />}
                text="Clear History"
              />
            </div>
          </div>

          {/* FILTERS */}
          <div className="flex flex-wrap gap-3">
            {["All", "Positive", "Negative", "Neutral"].map((f) => (
              <button
                key={f}
                onClick={() => {
                  setFilter(f);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-lg border text-sm ${
                  filter === f
                    ? "bg-blue-600 text-white border-blue-700"
                    : "bg-slate-100 border-slate-300 hover:bg-slate-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* TABLE */}
          {paginated.length === 0 ? (
            <p className="text-slate-500">No reviews found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="border px-4 py-3 text-left">Review</th>
                    <th className="border px-4 py-3 text-center">Sentiment</th>
                    <th className="border px-4 py-3 text-center">Confidence</th>
                    <th className="border px-4 py-3">Date</th>
                    <th className="border px-4 py-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((r, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="border px-4 py-3">{r.review}</td>
                      <td className="border px-4 py-3 text-center">{r.sentiment}</td>
                      <td className="border px-4 py-3 text-center">{r.confidence}%</td>
                      <td className="border px-4 py-3">{r.date}</td>
                      <td className="border px-4 py-3 text-center">
                        <button
                          onClick={() => deleteReview(reviews.indexOf(r))}
                          className="inline-flex items-center gap-1 px-3 py-1 text-xs bg-red-100 text-red-600 rounded hover:bg-red-200"
                        >
                          <TrashIcon small /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 flex-wrap">

              <IconButton
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(1)}
                icon={<FirstIcon />}
              />

              <IconButton
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                icon={<PrevIcon />}
              />

              {getPageNumbers().map((p, i) =>
                p === "..." ? (
                  <span key={i} className="px-2 text-slate-500">…</span>
                ) : (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(p)}
                    className={`w-9 h-9 rounded border ${
                      currentPage === p
                        ? "bg-blue-600 text-white border-blue-700"
                        : "bg-white border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}

              <IconButton
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                icon={<NextIcon />}
              />

              <IconButton
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(totalPages)}
                icon={<LastIcon />}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

/* ---------- BUTTONS ---------- */

function ActionButton({ onClick, icon, text, color }) {
  const styles = {
    blue: "bg-blue-600 hover:bg-blue-700",
    red: "bg-red-600 hover:bg-red-700",
  };
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-4 py-2 text-sm text-white rounded-lg ${styles[color]}`}
    >
      {icon}
      {text}
    </button>
  );
}

function IconButton({ onClick, icon, disabled }) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`w-9 h-9 flex items-center justify-center rounded border ${
        disabled
          ? "bg-slate-200 text-slate-400"
          : "bg-white hover:bg-slate-100"
      }`}
    >
      {icon}
    </button>
  );
}

/* ---------- ICONS ---------- */

const DownloadIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M12 3v12" />
    <path d="M7 10l5 5 5-5" />
    <path d="M5 21h14" />
  </svg>
);

const TrashIcon = ({ small }) => (
  <svg
    className={small ? "w-3 h-3" : "w-4 h-4"}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M6 6l1 14h10l1-14" />
  </svg>
);

const FirstIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M11 19l-7-7 7-7" />
    <path d="M20 19V5" />
  </svg>
);

const LastIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M13 5l7 7-7 7" />
    <path d="M4 5v14" />
  </svg>
);

const PrevIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M15 19l-7-7 7-7" />
  </svg>
);

const NextIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M9 5l7 7-7 7" />
  </svg>
);
