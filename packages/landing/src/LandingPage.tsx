import Link from "next/link";
import { CloudUpload, Headset, Monitor, ShieldCheck, Wifi } from "lucide-react";
import { Footer } from "./Footer";
import { Header } from "./Header";

export { Footer } from "./Footer";
export { Header } from "./Header";

const services = [
  { title: "Soporte técnico", description: "Rápido y confiable", icon: ShieldCheck },
  { title: "Redes y conectividad", description: "Hogares y empresas", icon: Wifi },
  { title: "Equipos y hardware", description: "Instalación y mantenimiento", icon: Monitor },
  { title: "Soluciones en la nube", description: "Seguridad y respaldo", icon: CloudUpload },
  { title: "Asesoría tecnológica", description: "Orientación personalizada", icon: Headset },
];

export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a1426] text-white">
      <Header />
      <main className="mx-auto w-[90%] flex-1 pb-12">
        <section id="nosotros" className="relative isolate flex min-h-[380px] items-center overflow-hidden rounded-xl bg-[#111d30] lg:min-h-[420px]">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-center lg:left-1/3" style={{ backgroundImage: "linear-gradient(90deg, #111d30 0%, rgba(17,29,48,.8) 27%, rgba(17,29,48,.18) 100%), url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80')" }} />
          <div className="max-w-xl px-6 py-14 sm:px-10 lg:px-12">
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Tu tecnología<br />siempre en marcha</h1>
            <p className="mt-5 max-w-md text-base leading-7 text-slate-300 sm:text-lg">Soporte técnico, redes y soluciones informáticas para personas y empresas.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#servicios" className="rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400">Nuestros servicios</Link>
              <Link href="#contacto" className="rounded-md border border-blue-500 px-5 py-3 text-sm font-semibold transition-colors hover:bg-blue-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400">Contáctanos</Link>
            </div>
          </div>
        </section>
        <section id="servicios" aria-label="Nuestros servicios" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map(({ title, description, icon: Icon }) => (
            <article key={title} className="min-h-36 rounded-xl bg-[#152238] p-6">
              <Icon aria-hidden="true" className="mb-5 h-7 w-7 text-[#52b5ff]" strokeWidth={2} />
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-1 text-sm text-slate-400">{description}</p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
