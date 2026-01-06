import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = ["#22c55e", "#ef4444", "#64748b"];

export default function Dashboard() {
  const [stats, setStats] = useState({
    positive: 0,
    negative: 0,
    neutral: 0,
    total: 0,
  });

  const [trendData, setTrendData] = useState([]);

  const userId = localStorage.getItem("userEmail");
  const STORAGE_KEY = `reviews_${userId}`;

  useEffect(() => {
    const updateStats = () => {
      const reviews =
        JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

      let positive = 0;
      let negative = 0;
      let neutral = 0;

      const trendMap = {};

      reviews.forEach((r) => {
        if (r.sentiment === "Positive") positive++;
        else if (r.sentiment === "Negative") negative++;
        else if (r.sentiment === "Neutral") neutral++;

        const day = r.date.split(",")[0];

        if (!trendMap[day]) {
          trendMap[day] = {
            date: day,
            Positive: 0,
            Negative: 0,
            Neutral: 0,
          };
        }

        trendMap[day][r.sentiment]++;
      });

      setStats({
        positive,
        negative,
        neutral,
        total: reviews.length,
      });

      setTrendData(Object.values(trendMap));
    };

    updateStats();
    const interval = setInterval(updateStats, 2000);
    return () => clearInterval(interval);
  }, [STORAGE_KEY]);

  const getPercent = (count) =>
    stats.total === 0
      ? 0
      : Math.round((count / stats.total) * 100);

  const pieData = [
    { name: "Positive", value: stats.positive },
    { name: "Negative", value: stats.negative },
    { name: "Neutral", value: stats.neutral },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center py-12">
      <div className="w-full max-w-7xl px-6 space-y-14">

        {/* HEADER */}
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold text-slate-900">
            Sentiment Analytics Dashboard
          </h2>
          <p className="text-slate-600">
            Visual overview of customer emotions & trends
          </p>
        </div>

        {/* KPI SECTION */}
        <section className="bg-white rounded-2xl shadow border p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <KPI label="Total Reviews" value={stats.total} />
            <KPI label="Positive" value={stats.positive} color="green" />
            <KPI label="Negative" value={stats.negative} color="red" />
            <KPI label="Neutral" value={stats.neutral} color="gray" />
          </div>
        </section>

        {/* PIE + BAR SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* PIE CARD */}
        <div className="bg-white rounded-2xl shadow border p-8 h-[380px] flex flex-col">
  <h3 className="text-lg font-semibold mb-4">
    Sentiment Distribution
  </h3>

  {/* Chart Container */}
  <div className="flex-1">
    <ResponsiveContainer>
      <PieChart>
        <Pie
          data={pieData}
          dataKey="value"
          nameKey="name"
          outerRadius="65%"
          label
        >
          {pieData.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>

        <Tooltip />

        {/* 👇 LEGEND MOVED UP */}
        <Legend
          verticalAlign="top"
          align="center"
          height={36}
        />
      </PieChart>
    </ResponsiveContainer>
  </div>
</div>


          {/* BAR CARD */}
          <div className="bg-white rounded-2xl shadow border p-8 space-y-6">
            <h3 className="text-lg font-semibold">
              Sentiment Percentage
            </h3>

            <Bar
              label="Positive"
              percent={getPercent(stats.positive)}
              color="bg-green-500"
            />
            <Bar
              label="Negative"
              percent={getPercent(stats.negative)}
              color="bg-red-500"
            />
            <Bar
              label="Neutral"
              percent={getPercent(stats.neutral)}
              color="bg-slate-500"
            />
          </div>
        </section>

        {/* TREND SECTION */}
        <section className="bg-white rounded-2xl shadow border p-10">
          <h3 className="text-xl font-semibold text-slate-800 mb-8">
            Sentiment Trend Over Time
          </h3>

          <div className="h-[420px]">
            {trendData.length === 0 ? (
              <p className="text-slate-500">
                No trend data available.
              </p>
            ) : (
              <ResponsiveContainer>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="Positive"
                    stroke="#22c55e"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="Negative"
                    stroke="#ef4444"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="Neutral"
                    stroke="#64748b"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </section>

        {/* INSIGHTS */}
        <section className="bg-slate-100 rounded-2xl border p-8">
          <h3 className="text-lg font-semibold text-slate-800 mb-3">
            Insights
          </h3>
          <p className="text-slate-600 leading-relaxed">
            This dashboard highlights both current sentiment distribution
            and historical trends. A sudden rise in negative sentiment
            may indicate service or product issues that require immediate
            attention.
          </p>
        </section>

      </div>
    </div>
  );
}

/* ---------- COMPONENTS ---------- */

function KPI({ label, value, color }) {
  const colors = {
    green: "bg-green-100 text-green-700",
    red: "bg-red-100 text-red-700",
    gray: "bg-gray-100 text-gray-700",
    default: "bg-slate-200 text-slate-800",
  };

  return (
    <div className={`p-6 rounded-xl ${colors[color || "default"]}`}>
      <p className="text-sm font-medium mb-2">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

function Bar({ label, percent, color }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <div className="w-full h-3 bg-gray-200 rounded">
        <div
          className={`h-full ${color} rounded transition-all duration-500`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
