import { useState, useEffect } from "react";

const EMAILJS_PUBLIC_KEY = "7sNkqzyXvg8ofg2bX";
const EMAILJS_SERVICE = "service_6d64t5a";
const EMAILJS_TEMPLATE = "template_jw74jmj";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);   // { ok: boolean, text: string }
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    if (window.emailjs) window.emailjs.init(EMAILJS_PUBLIC_KEY);
  }, []);

  function update(field, value) {
    setForm(f => ({ ...f, [field]: value }));
    setErrors(e => ({ ...e, [field]: null }));
    setShowSummary(false);
  }

  function validate() {
    const next = {};

    if (!form.name.trim()) {
      next.name = "Add your name so I know who I'm replying to.";
    }

    if (!form.email.trim()) {
      next.email = "Add an email so I can reply.";
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = "That doesn't look like a valid email address.";
    }

    if (!form.message.trim()) {
      next.message = "Add a message.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setResult(null);

    if (!validate()) {
      // UX FIX: Triggers your nice UI banner instead of a browser alert()
      setShowSummary(true);
      return;
    }

    if (!window.emailjs) {
      setResult({ ok: false, text: "The mail service didn't load. Email me directly instead." });
      return;
    }

    setSending(true);

    try {
      await window.emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, {
        from_name: form.name.trim(),
        from_email: form.email.trim(),
        message: form.message.trim(),
      });

      setResult({ ok: true, text: "Message sent. I'll get back to you shortly." });
      setForm({ name: "", email: "", message: "" });

    } catch (err) {
      console.error("EmailJS send failed:", err);
      setResult({ ok: false, text: "That didn't send. Email me directly instead." });

    } finally {
      setSending(false);
    }
  }

  // UPGRADED: Modern rounded inputs with focus rings
  const fieldClass =
    "w-full bg-slate-50 border border-[#0038A8]/20 rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0038A8] focus:bg-white transition-all shadow-sm";
  const labelClass =
    "block text-[11px] font-black text-slate-500 uppercase tracking-widest mb-2";

  return (
    <section className="animate-in fade-in duration-500">
      <h2 className="text-3xl 2xl:text-4xl font-black text-slate-900 tracking-tight">
        Get in touch
      </h2>
      <p className="text-[11px] tracking-[0.15em] uppercase text-[#0038A8] font-bold mt-2">
        Usually reply within a day
      </p>

      <p className="text-slate-600">
        <span className="text-[#0038A8] font-bold">Hiring</span>,{' '}
        <span className="text-[#0038A8] font-bold">freelance</span>,
        or just want to point out something I got wrong in the code —{' '}
        <span className="text-[#0038A8] font-bold">all welcome</span>.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 max-w-xl space-y-6" noValidate>

        {/* UPGRADED: Soft red error banner */}
        {showSummary && (
          <div
            role="alert"
            className="flex items-start gap-3 border border-red-200 bg-red-50 rounded-xl px-5 py-4 shadow-sm"
          >
            <svg
              width="20" height="20" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" className="text-red-600 shrink-0 mt-0.5"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>

            <div>
              <p className="text-sm font-black text-red-800 tracking-tight">
                Please check the form
              </p>
              <p className="text-sm text-red-600 mt-0.5 font-medium">
                Fill in the highlighted fields below and try again.
              </p>
            </div>
          </div>
        )}

        <div>
          <label htmlFor="name" className={labelClass}>Name</label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={`${fieldClass} ${errors.name ? 'border-red-300 bg-red-50' : ''}`}
            value={form.name}
            onChange={e => update("name", e.target.value)}
          />
          {errors.name && (
            <small className="text-red-600 text-xs font-bold mt-1.5 block">{errors.name}</small>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={`${fieldClass} ${errors.email ? 'border-red-300 bg-red-50' : ''}`}
            value={form.email}
            onChange={e => update("email", e.target.value)}
          />
          {errors.email && (
            <small className="text-red-600 text-xs font-bold mt-1.5 block">{errors.email}</small>
          )}
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>Message</label>
          <textarea
            id="message"
            rows={5}
            className={`${fieldClass} resize-none ${errors.message ? 'border-red-300 bg-red-50' : ''}`}
            value={form.message}
            onChange={e => update("message", e.target.value)}
          />
          <small
            className={`text-xs font-bold mt-1.5 block ${errors.message ? "text-red-600" : "text-slate-400"
              }`}
          >
            {errors.message || "Add a message"}
          </small>
        </div>

        <button
          type="submit"
          disabled={sending}
          className="w-full bg-[#0038A8] hover:bg-blue-900 text-white py-4 rounded-xl text-sm font-bold tracking-wide transition-all shadow-md disabled:bg-slate-300 disabled:cursor-not-allowed border-0"
        >
          {sending ? "Sending…" : "Send message"}
        </button>

        {result && (
          <div className={`p-4 rounded-xl text-sm font-bold border ${result.ok ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-red-50 text-red-800 border-red-200"}`}>
            {result.ok ? `✅ ${result.text}` : `⚠️ ${result.text}`}
          </div>
        )}
      </form>
    </section>
  );
}