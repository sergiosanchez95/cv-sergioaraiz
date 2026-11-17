import Hero from "./components/hero";
import Experience from "./components/experience";
import Image from "next/image";

export default function Home() {
  return (
    // Quitamos h-screen y overflow-hidden del main
    <main className="flex flex-col lg:flex-row min-h-screen bg-[var(--base-white)]">
      
      {/* Aside - Usamos 'sticky' y 'top-0' para que se quede fijo en escritorio */}
      <aside className="w-full lg:w-1/3 lg:h-screen lg:sticky lg:top-0 p-10 lg:py-16 lg:px-12 bg-[var(--subtle-bg)] border-b lg:border-b-0 lg:border-r border-[var(--subtle-bg)] flex flex-col items-center lg:items-start text-center lg:text-left justify-between">
        
        <div className="w-full flex flex-col items-center lg:items-start">
          <div className="w-32 h-32 bg-gray-200 rounded-2xl mb-8 shadow-sm overflow-hidden relative">
            <Image 
              src="/1657077361859.jpeg"
              alt="Sergio Araiz" 
              fill                   
              className="object-cover" 
              priority     
            />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Sergio Araiz Nuñez</h2>
          <p className="text-sm text-[var(--base-gray)]">Computer Systems Engineer</p>
        </div>
        
        <div className="text-[11px] font-mono text-[var(--base-gray)] space-y-2 mt-10 lg:mt-0">
          <p>Morelia, Michoacán, Mexico</p>
          <p>sergioaraizsanz@outlook.com</p>
          <p>+52 753 120 7945</p>
        </div>
      </aside>

      {/* Sección de contenido - Ya no necesita overflow-y-auto */}
      <section className="flex-1">
        <Hero />
        <Experience />
        <footer className="px-10 lg:px-20 py-10 text-[10px] text-[var(--base-gray)] uppercase tracking-widest">
          © 2026 Sergio Araiz
        </footer>
      </section>
      
    </main>
  );
}