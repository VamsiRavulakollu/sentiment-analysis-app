export default function About() {
  return (
    <div className="min-h-[calc(100vh-112px)] bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl">

        <div className="bg-white rounded-3xl shadow-xl border px-10 py-16 space-y-16">

          {/* HEADER */}
          <div className="text-center space-y-4">
            <InfoIcon />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              About the Project
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed max-w-4xl mx-auto">
              Manual analysis of customer feedback is time-consuming and inefficient.
              This project automates sentiment detection from customer reviews in
              real time, helping businesses understand customer emotions instantly
              and take proactive decisions.
            </p>
          </div>

          {/* PROBLEM & OBJECTIVE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <InfoCard
              icon={<WarningIcon />}
              title="Problem Statement"
              text="Organizations receive large volumes of unstructured customer feedback.
              Manual analysis is slow, error-prone, and not scalable."
            />

            <InfoCard
              icon={<TargetIcon />}
              title="Project Objective"
              text="To design a real-time sentiment analysis system that automatically
              classifies customer feedback as Positive, Negative, or Neutral."
            />
          </div>

          {/* TECHNOLOGIES */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-slate-800 text-center">
              Technologies Used
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              <TechCard icon={<ReactIcon />} label="React" desc="Frontend UI" />
              <TechCard icon={<NlpIcon />} label="NLP" desc="Text Processing" />
              <TechCard icon={<BrainIcon />} label="BERT & LSTM" desc="Deep Learning" />
              <TechCard icon={<StreamIcon />} label="Streaming Data" desc="Real-Time Inputs" />
            </div>
          </div>

          {/* BENEFITS */}
          <div className="bg-slate-100 border rounded-xl p-10 space-y-6">
            <h3 className="text-2xl font-semibold text-slate-800 text-center">
              Benefits to Businesses
            </h3>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-600">
              <Benefit text="Understand customer emotions in real time" />
              <Benefit text="Improve customer satisfaction and experience" />
              <Benefit text="Detect negative feedback early" />
              <Benefit text="Support data-driven business decisions" />
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ---------- SMALL COMPONENTS ---------- */

function InfoCard({ icon, title, text }) {
  return (
    <div className="bg-slate-100 hover:bg-white transition border rounded-xl p-8 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        {icon}
        <h4 className="text-lg font-semibold text-slate-800">
          {title}
        </h4>
      </div>
      <p className="text-slate-600 leading-relaxed">
        {text}
      </p>
    </div>
  );
}

function TechCard({ icon, label, desc }) {
  return (
    <div className="bg-white border rounded-xl p-6 text-center hover:shadow-md transition">
      <div className="flex justify-center mb-3">{icon}</div>
      <p className="text-base font-semibold text-slate-800">
        {label}
      </p>
      <p className="text-sm text-slate-600">
        {desc}
      </p>
    </div>
  );
}

function Benefit({ text }) {
  return (
    <li className="flex items-start gap-3">
      <CheckIcon />
      <span>{text}</span>
    </li>
  );
}

/* ---------- SVG ICONS ---------- */

function InfoIcon() {
  return (
    <svg className="w-12 h-12 mx-auto text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z" />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M12 12m-7 0a7 7 0 1014 0 7 7 0 10-14 0M12 12l4-4" />
    </svg>
  );
}

function ReactIcon() {
  return (
    <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="2" />
      <path d="M7.5 12c0-4.142 2.015-7.5 4.5-7.5S16.5 7.858 16.5 12s-2.015 7.5-4.5 7.5S7.5 16.142 7.5 12z" />
    </svg>
  );
}

function BrainIcon() {
  return (
    <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M9 3a3 3 0 00-3 3v1a3 3 0 000 6v1a3 3 0 003 3M15 3a3 3 0 013 3v1a3 3 0 010 6v1a3 3 0 01-3 3M9 21V3M15 21V3" />
    </svg>
  );
}

function NlpIcon() {
  return (
    <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M3 12h18M3 6h18M3 18h18" />
    </svg>
  );
}

function StreamIcon() {
  return (
    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M4 4v16M10 4v16M16 4v16M22 4v16" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-green-600 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}
