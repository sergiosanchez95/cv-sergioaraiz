export default function Hero() {
  return (
    <section className="min-h-[70vh] flex flex-col justify-center px-10 md:px-20 py-20">
      <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[var(--base-gray)] mb-6">
        Automation & Technical Support
      </span>

      <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-8 text-[var(--base-black)]">
        Systems Engineer focused on precision and scale.
      </h1>

      <p className="text-lg md:text-xl text-[var(--base-gray)] max-w-xl mb-12 leading-relaxed">
        Specializing in automation tooling and workflow optimization. I transform complex technical challenges into scalable, efficient solutions.
      </p>

      <div className="flex flex-wrap gap-2">
        {["Node.js", "JavaScript", "SQL", "Linux", "API REST", "Git"].map(skill => (
          <span key={skill} className="px-4 py-1 bg-[var(--subtle-bg)] text-[var(--base-black)] text-[10px] font-bold uppercase tracking-widest rounded-full">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}