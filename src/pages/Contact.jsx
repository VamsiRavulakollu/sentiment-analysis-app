import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_h626y8l",
        "template_e86xauc",
        {
          user_email: email,
          name: email,
          title: message,
        },
        "10lB19bid2Lu3DmM1"
      )
      .then(() => {
        setSuccess(true);
        setEmail("");
        setMessage("");
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        alert("Failed to send message ❌");
      });
  };

  return (
    <div className="min-h-[calc(100vh-112px)] bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border p-10 space-y-8">

        {/* HEADER */}
        <div className="text-center space-y-3">
          <MailIcon />
          <h2 className="text-2xl font-bold text-slate-900">
            Contact & Feedback
          </h2>
          <p className="text-slate-600 text-sm">
            Have feedback or questions? We’d love to hear from you.
          </p>
        </div>

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded-lg text-sm">
            <CheckIcon />
            <span>Thank you! Your message has been sent successfully.</span>
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* EMAIL */}
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
              <EmailIcon />
              Your Email
            </label>
            <input
              type="email"
              placeholder="example@email.com"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* MESSAGE */}
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
              <MessageIcon />
              Your Message
            </label>
            <textarea
              rows="4"
              placeholder="Share your feedback..."
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full h-11 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>

      </div>
    </div>
  );
}

/* ---------- SVG ICONS ---------- */

function MailIcon() {
  return (
    <svg className="w-12 h-12 mx-auto text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M3 8l9 6 9-6M4 6h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M3 8l9 6 9-6" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M7 8h10M7 12h6M5 20l4-4h10a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}
