import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Work() {
  return (
    <section className="animate-in fade-in duration-500">
      <h2 className="text-3xl 2xl:text-4xl font-black text-slate-900 tracking-tight">
        Selected work
      </h2>
      <p className="text-[11px] tracking-[0.15em] uppercase text-[#0B2C6B] font-bold mt-2">
        {projects.length} deployed projects
      </p>

      {/* Increased spacing to give the upgraded cards room to breathe */}
      <div className="mt-10 space-y-10">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}