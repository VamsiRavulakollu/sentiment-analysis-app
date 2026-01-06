export default function Footer() {
  return (
    <footer className="w-full h-12 bg-slate-100 text-slate-600 flex flex-col items-center justify-center border-t">
      
      <p className="text-xs">
        © {new Date().getFullYear()} Real-Time Customer Sentiment Analysis
      </p>

      <p className="text-[11px] text-slate-500">
        Built with React • NLP • BERT • LSTM
      </p>

    </footer>
  );
}
