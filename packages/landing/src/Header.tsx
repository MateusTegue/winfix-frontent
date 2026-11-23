import Link from "next/link";

export function Header() {
  return (
    <header className="w-full bg-[#0a1426] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-8 lg:px-10">
        <Link href="/" aria-label="Winfix - Inicio" className="text-3xl font-extrabold tracking-tight">winfix</Link>
        <nav aria-label="Navegación principal" className="order-3 flex w-full flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-300 md:order-none md:w-auto">
          <Link href="/" className="transition-colors hover:text-white">Inicio</Link>
          <Link href="#servicios" className="transition-colors hover:text-white">Servicios</Link>
          <Link href="#nosotros" className="transition-colors hover:text-white">Nosotros</Link>
          <Link href="#contacto" className="transition-colors hover:text-white">Contacto</Link>
        </nav>
        <Link href="/login" className="rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400">Solicitar soporte</Link>
      </div>
    </header>
  );
}
