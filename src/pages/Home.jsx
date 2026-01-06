import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-112px)] bg-slate-50 flex items-center justify-center px-4">
      
      <div className="w-full max-w-7xl">
        
        {/* HERO CARD */}
        <div className="bg-white rounded-3xl shadow-xl border px-10 py-16">

          {/* HERO GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

            {/* LEFT CONTENT */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
                Real-Time Customer<br />
                <span className="text-blue-600">Sentiment Analysis</span>
              </h1>

              <p className="text-slate-600 text-lg leading-relaxed mb-10">
                Analyze customer feedback in real time and automatically
                classify sentiments as{" "}
                <span className="font-medium text-green-600">Positive</span>,{" "}
                <span className="font-medium text-red-600">Negative</span>, or{" "}
                <span className="font-medium text-slate-600">Neutral</span>{" "}
                using modern Natural Language Processing techniques.
              </p>

              {/* CTA BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-5">
                <Link
                  to="/analyze"
                  className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition text-center"
                >
                  Analyze Reviews
                </Link>

                <Link
                  to="/dashboard"
                  className="px-8 py-4 bg-slate-800 text-white font-semibold rounded-lg hover:bg-slate-900 transition text-center"
                >
                  View Dashboard
                </Link>
              </div>
            </div>

            {/* RIGHT ILLUSTRATION */}
            <div className="flex justify-center">
              <HeroIllustration />
            </div>
          </div>

          {/* FEATURES */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
            <Feature
              icon={<BoltIcon />}
              title="Real-Time Analysis"
              desc="Instant sentiment detection as soon as users submit their feedback."
            />
            <Feature
              icon={<BrainIcon />}
              title="NLP & Deep Learning"
              desc="Built using NLP concepts inspired by models like BERT and LSTM."
            />
            <Feature
              icon={<ChartIcon />}
              title="Accurate Insights"
              desc="Clear sentiment labels with confidence scores and analytics."
            />
          </div>

        </div>
      </div>
    </div>
  );
}

/* ---------- FEATURE CARD ---------- */
function Feature({ icon, title, desc }) {
  return (
    <div className="bg-slate-100 hover:bg-white transition border rounded-xl p-8 text-center shadow-sm">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-slate-800 mb-3">
        {title}
      </h3>
      <p className="text-slate-600 text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  );
}

/* ---------- SVG ICONS ---------- */

function BoltIcon() {
  return (
    <svg
      className="w-10 h-10 text-blue-600"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
    </svg>
  );
}

function BrainIcon() {
  return (
    <svg
      className="w-10 h-10 text-purple-600"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M9 3a3 3 0 00-3 3v1a3 3 0 000 6v1a3 3 0 003 3M15 3a3 3 0 013 3v1a3 3 0 010 6v1a3 3 0 01-3 3M9 21V3M15 21V3" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg
      className="w-10 h-10 text-green-600"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M4 19V5M10 19V9M16 19V13M22 19H2" />
    </svg>
  );
}

/* ---------- HERO ILLUSTRATION ---------- */
function HeroIllustration() {
  return (
    <svg
      className="w-full max-w-md"
      viewBox="0 0 400 300"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="400" height="300" rx="20" fill="#f1f5f9" />
      <circle cx="120" cy="120" r="40" fill="#22c55e" />
      <circle cx="200" cy="160" r="40" fill="#ef4444" />
      <circle cx="280" cy="120" r="40" fill="#64748b" />
      <text x="105" y="125" fill="white" fontSize="14">+ve</text>
      <text x="185" y="165" fill="white" fontSize="14">-ve</text>
      <text x="260" y="125" fill="white" fontSize="14">neu</text>
    </svg>
  );
}
