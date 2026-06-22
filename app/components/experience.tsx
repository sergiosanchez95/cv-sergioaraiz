const Jobs = [
  {
    title: "Support L2",
    company: "Rever, Inc",
    duration: "Oct 2022 - Present",
    description: [
      "Analyze and document critical bugs, streamlining communication between clients and engineering teams.",
      "Develop Node.js internal automations to optimize manual workflows and increase operational efficiency.",
      "Execute comprehensive endpoint testing for the Rever API, ensuring system stability before deployment.",
      "Proactive system monitoring and alarm configuration to ensure maximum operational uptime.",
      "Provide advanced technical support, guiding enterprise clients through complex incident resolution."
    ]
  },
  {
    title: "Customer Support Representative",
    company: "Zoho",
    duration: "Oct 2020 - May 2022",
    description: [
      "Delivered high-level technical support across the Zoho ecosystem for end-users.",
      "Performed code debugging and logical analysis for custom client and partner implementations.",
      "Managed Front-end APIs, ensuring seamless integration between Zoho services and client systems.",
      "Led technical onboarding for new hires and conducted strategic product demonstrations."
    ]
  },
  {
    title: "Developer",
    company: "H. Ayuntamiento de Lázaro Cárdenas",
    duration: "Feb 2019 - Jul 2020",
    description: [
      "Developed full-stack web and mobile applications (Laravel, Angular, Ionic) to digitize government processes.",
      "Architected and consumed RESTful APIs to efficiently connect internal services.",
      "Executed re-engineering and normalization of critical databases (SQL Server) for CAPALAC, improving data integrity and query performance."
    ]
  },
  {
    title: "Web Developer",
    company: "Devector Corp",
    duration: "Feb 2018 - May 2020",
    description: ["Designed and maintained corporate web solutions, focusing on scalability and user experience."]
  },
  {
    title: "Freelance",
    company: "Independent",
    duration: "Sept 2017 - Jan 2018",
    description: ["Developed custom web projects and provided independent technical support, managing the full project lifecycle."]
  }
];

export default function Experience() {
  return (
    <section className="px-10 md:px-20 py-20">
      <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--base-gray)] mb-12">Experience</h2>
      <div className="space-y-12">
        {Jobs.map((job, index) => (
          <div key={index} className="relative pl-8 border-l border-[var(--subtle-bg)]">
            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-[var(--base-black)]" />
            <h3 className="text-xl font-bold text-[var(--base-black)]">{job.title}</h3>
            <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--base-gray)] mb-3">
              <span className="font-semibold text-[var(--base-black)]">{job.company}</span>
              <span>•</span>
              <span className="font-mono text-[var(--base-gray)]">{job.duration}</span>
            </div>
            <ul className="list-none space-y-2">
              {job.description.map((task, i) => (
                <li key={i} className="text-[var(--base-gray)] text-sm leading-relaxed flex gap-2">
                  <span className="text-[var(--base-black)]">•</span> {task}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}