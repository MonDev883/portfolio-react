export default function ProjectCard({ project }) {
  return (
    <article className="bg-white border border-[#0038A8]/20 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
      
      {/* Top Banner */}
      <div className="bg-[#0038A8] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[10px] font-black tracking-[0.2em] uppercase text-blue-200">
          {project.ref}
        </span>
        <span className="text-[10px] font-black tracking-[0.2em] uppercase text-blue-200 bg-white/10 px-2 py-0.5 rounded-full">
          {project.status}
        </span>
      </div>

      {/* Image (Conditionally rendered to prevent broken image icons) */}
      {project.image && (
        <div className="border-b border-slate-100 bg-slate-50 overflow-hidden">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="w-full object-cover transform hover:scale-[1.02] transition-transform duration-700"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="p-6 sm:p-8 flex flex-col flex-1">
        
        {/* Headers */}
        <div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">
            {project.title}
          </h3>
          <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#0038A8] mt-2">
            {project.subtitle}
          </p>
        </div>

        {/* Summary */}
        <p className="mt-5 text-sm text-slate-600 font-medium leading-relaxed">
          {project.summary}
        </p>

        {/* Highlights / Points */}
        <ul className="mt-6 space-y-3.5 text-sm text-slate-700 font-medium">
          {project.points.map((point, i) => (
            <li key={i} className="flex gap-3.5 items-start">
              <span className="text-[#0038A8] shrink-0 font-bold mt-0.5">→</span>
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {project.tech.map(item => (
            <span key={item} className="bg-slate-50 border border-[#0038A8]/20 text-slate-600 px-3 py-1.5 rounded-lg text-[10px] font-black tracking-widest uppercase cursor-default">
              {item}
            </span>
          ))}
        </div>

        {/* Actions & Links (Pushed to bottom of card) */}
        <div className="mt-auto pt-8 flex flex-wrap items-center gap-5">
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-bold text-slate-500 hover:text-[#0038A8] transition-colors"
            >
              Read the code ↗
            </a>
          )}
          
          {/* Only render the demo button if a URL actually exists */}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest bg-[#0038A8] text-white px-4 py-2.5 rounded-xl hover:bg-blue-900 transition-colors shadow-sm"
            >
              {project.demoLabel} ↗
            </a>
          )}
        </div>

        {/* Footnote */}
        {project.note && (
          <p className="text-[11px] font-bold text-slate-400 mt-4">
            {project.note}
          </p>
        )}
      </div>

    </article>
  );
}