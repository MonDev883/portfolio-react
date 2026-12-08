export default function About() {
  return (
    <section className="animate-in fade-in duration-500">
      <h2 className="text-3xl sm:text-4xl 2xl:text-5xl font-black text-slate-900 tracking-tight leading-tight">
        I build the systems<br />
        <span className="text-[#0038A8]">institutions run on.</span>
      </h2>

      <div className="mt-8 space-y-5 text-base text-slate-600 max-w-2xl font-medium leading-relaxed">
        <p>
          I am a Full-Stack MERN Developer focused on digitizing manual workflows, building administrative portals, and solving real-world local problems. Working primarily with <strong className="text-slate-900 font-bold">Node.js, Express, MongoDB, and React</strong>, my projects handle public money and personal records — managing application workflows, approval chains, payout scheduling, and secure audit trails.
        </p>
        <p>
          I started coding because I queued for financial assistance myself. Early morning, long line, no way to know if I had been approved until I reached the counter. That frustration became the blueprint for the first system on this site.
        </p>
        <p>
          Most of what I know comes from shipping real projects, breaking them, and finding out why. I am a highly resourceful problem-solver, dedicated to grasping complex concepts line-by-line, structuring secure backend architectures, and deploying complete, scalable solutions efficiently while continuously expanding my technical foundation.
        </p>
      </div>

      {/* Upgraded Bug Story Card */}
      <div className="mt-12 bg-white border border-[#0038A8]/20 rounded-2xl shadow-sm overflow-hidden">
        <div className="border-l-4 border-[#0038A8] p-6 sm:p-8 bg-slate-50">
          <p className="text-[11px] font-black tracking-[0.2em] uppercase text-[#0038A8] mb-4">
            Debugging in the Wild
          </p>
          <p className="text-slate-700 text-sm leading-relaxed mb-3 font-medium">
            A one-word typo in an SMS API service meant every applicant who entered their number in the <code className="bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded text-[11px] font-mono font-bold">+63</code> format silently received nothing. It hid for a month because the function caught its own errors and returned <code className="bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded text-[11px] font-mono font-bold">false</code> — and the caller never checked.
          </p>
          <p className="text-slate-700 text-sm leading-relaxed mb-5 font-medium">
            I found it by auditing the code and noticing a <code className="bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded text-[11px] font-mono font-bold">try/catch</code> block wrapped around a function that could never throw. The error handling was purely decorative.
          </p>
          <div className="bg-white border border-[#0038A8]/20 rounded-xl p-4 mt-2 shadow-sm">
            <p className="text-[#0038A8] text-sm font-bold m-0 flex items-start gap-2.5">
              <span className="text-lg leading-none">💡</span>
              <span className="leading-snug">
                The Takeaway: Error handling that swallows errors is worse than no error handling at all, because it falsely looks like the system is working.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}