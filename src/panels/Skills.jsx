const GROUPS = [
  {
    label: "Backend",
    items: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT Auth", "REST APIs"],
  },
  {
    label: "Frontend",
    items: ["React", "React Router", "Tailwind CSS", "JavaScript", "HTML & CSS"],
  },
  {
    label: "Tools & Services",
    items: ["Git & GitHub", "Render", "Netlify", "MongoDB Atlas", "Cloudinary", "Nodemailer", "Semaphore SMS API"],
  },
  {
    label: "Design & IT Support",
    items: [
      "Adobe Photoshop",
      "PC Hardware & Setup",
      "LAN / WAN Configuration",
      "Remote Support (AnyDesk)",
    ],
    note: "Derived from my current role in a corporate IT department — handling hardware setup, local network configuration, remote troubleshooting, and digital design work.",
  },
];

const LEARNING = ["TypeScript", "Automated Testing", "PostgreSQL"];

export default function Skills() {
  return (
    <section className="animate-in fade-in duration-500">
      <h2 className="text-3xl 2xl:text-4xl font-black text-slate-900 tracking-tight">Skills</h2>
      <p className="text-[11px] tracking-[0.15em] uppercase text-[#0038A8] font-bold mt-2">
        What I've actually shipped with
      </p>

      <div className="mt-10 space-y-10">
        {GROUPS.map(group => (
          <div key={group.label}>
            <p className="text-[11px] font-black tracking-[0.2em] uppercase text-slate-400 mb-4">
              {group.label}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {group.items.map(item => (
                <span
                  key={item}
                  className="bg-white border border-[#0038A8]/20 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm hover:border-[#0038A8] hover:text-[#0038A8] hover:shadow-md transition-all cursor-default select-none"
                >
                  {item}
                </span>
              ))}
            </div>
            {group.note && (
              <div className="mt-4 flex items-start gap-3 bg-slate-50 border border-[#0038A8]/20 rounded-xl p-4 max-w-2xl">
                <span className="text-lg leading-none shrink-0">💼</span>
                <p className="text-sm text-slate-600 font-medium leading-relaxed m-0">
                  {group.note}
                </p>
              </div>
            )}
          </div>
        ))}

        {/* Currently Learning Section */}
        <div className="pt-10 border-t border-[#0038A8]/20">
          <p className="text-[11px] font-black tracking-[0.2em] uppercase text-slate-400 mb-4">
            Currently learning
          </p>
          <div className="flex flex-wrap gap-2.5">
            {LEARNING.map(item => (
              <span
                key={item}
                className="bg-slate-50 border border-dashed border-slate-300 text-slate-500 rounded-xl px-4 py-2.5 text-sm font-bold cursor-default select-none"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="text-sm text-slate-500 mt-4 max-w-xl font-medium leading-relaxed">
            Listed separately on purpose. I have read the documentation and started building with these, but I haven't shipped a production project with them yet.
          </p>
        </div>
      </div>
    </section>
  );
}