const RESUME_PROJECTS = [
  {
    title: "Barangay 532 Management System & Public Portal",
    meta: "Self-directed · 2026",
    text: "Full-stack MERN application handling public document requests and assistance scheduling. Features role-based admin access, custom HTML5 Canvas appointment slip generation, and a mobile-first UI for residents.",
  },
  {
    title: "City Hall Financial Assistance Portal",
    meta: "Self-directed · 2026",
    text: "Full-stack application managing city assistance programmes end-to-end. Includes public application forms, staff review dashboards, automated SMS notifications via Semaphore API, and secure audit trails. Deployed on Render and Vercel.",
  },
  {
    title: "E-Commerce Admin Portal (Refreshed & Renewed)",
    meta: "Freelance / Internal · 2026",
    text: "Built and handed over a full-stack inventory and order management system for an herbal beauty products business. Features secure image uploads, category filtering, and automated CSV order exports.",
  },
  {
    title: "PNP Accounting Portal",
    meta: "Self-directed · 2026",
    text: "Double-entry accounting system with trial balance reporting, date-range filtering, and formatted PDF/Excel statement exports.",
  },
];

const EXPERIENCE = [
  {
    title: "Graphic Designer & IT Support",
    meta: "Pureform Cosmetic Products Inc. · Oct 2025 – Present",
    text: "Design print artwork, packaging layouts, and digital assets. Provide cross-functional IT support including hardware troubleshooting, software maintenance, and local network configuration.",
  },
];

const EDUCATION = [
  {
    title: "BS Information Technology",
    meta: "City of Malabon University · 2018–2022",
  },
];

// UPGRADED: Modern timeline node design
function Entry({ item, isLast }) {
  return (
    <div className={`relative pl-8 ${isLast ? "" : "pb-8"}`}>
      {/* Vertical Line */}
      {!isLast && (
        <div className="absolute top-2 left-[5px] bottom-[-8px] w-[2px] bg-slate-200 rounded-full"></div>
      )}
      {/* Timeline Dot */}
      <div className="absolute top-1.5 left-0 w-[12px] h-[12px] rounded-full bg-white border-[3px] border-[#0038A8] shadow-sm"></div>

      <p className="font-black text-slate-900 text-base">{item.title}</p>
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0038A8] mt-1">{item.meta}</p>
      {item.text && (
        <p className="text-sm text-slate-600 mt-2.5 leading-relaxed font-medium">{item.text}</p>
      )}
    </div>
  );
}

function Group({ label, items }) {
  return (
    <div>
      <p className="text-[11px] font-black tracking-[0.2em] uppercase text-slate-400 mb-6">
        {label}
      </p>
      {items.map((item, i) => (
        <Entry key={item.title} item={item} isLast={i === items.length - 1} />
      ))}
    </div>
  );
}

export default function Resume() {
  return (
    <section className="animate-in fade-in duration-500">
      <h2 className="text-3xl 2xl:text-4xl font-black text-slate-900 tracking-tight">Resume</h2>
      <p className="text-[11px] tracking-[0.15em] uppercase text-[#0038A8] font-bold mt-2">
        Junior Web Developer · IT Staff
      </p>

      {/* UPGRADED: Pill-shaped download button with hover states */}
      <a
        href="/Raymond-Mancera-CV.pdf"
        download
        className="mt-6 inline-flex items-center gap-2.5 bg-[#0038A8] text-white px-6 py-3.5 rounded-full text-sm font-bold tracking-wide hover:bg-blue-900 hover:shadow-md transition-all border-0"
      >
        Download CV (PDF)
        <span aria-hidden="true" className="text-lg leading-none">↓</span>
      </a>

      <div className="mt-12 space-y-10">
        <Group label="Projects" items={RESUME_PROJECTS} />
        <Group label="Experience" items={EXPERIENCE} />
        <Group label="Education" items={EDUCATION} />

        {/* UPGRADED: "How I work" moved into a professional UI card */}
        <div className="mt-10 bg-slate-50 border border-[#0038A8]/20 rounded-2xl p-6 sm:p-8 shadow-sm">
          <p className="text-[11px] font-black tracking-[0.2em] uppercase text-[#0038A8] mb-5">
            How I work
          </p>
          <ul className="space-y-3.5 text-sm text-slate-700 font-medium">
            {[
              "My projects are thoroughly documented — READMEs explain not just what the code does, but why significant architectural decisions were made.",
              "I focus heavily on edge cases, user validation, and strict error handling before shipping.",
              "I have built these systems solo from the ground up, and I am looking for a team where I can contribute immediately while learning from senior engineers.",
            ].map((point, i) => (
              <li key={i} className="flex gap-3.5 items-start">
                <span className="text-[#0038A8] shrink-0 font-bold mt-0.5">→</span>
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}