import Link from "next/link";

export function Header() {
  return (


    <header className="relative z-50 w-full bg-[#0b1426]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <Link
          href="/"
          aria-label="Winfix - Inicio"
          className="text-2xl font-extrabold tracking-tight text-white"
        >
          winfix
        </Link>

        {/* Navegación */}
        <nav className="hidden items-center gap-7 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-white transition-colors hover:text-blue-400"
          >
            Inicio
          </Link>

          <Link
            href="#servicios"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Servicios
          </Link>

          <Link
            href="#nosotros"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Nosotros
          </Link>

          <Link
            href="#contacto"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Contacto
          </Link>
        </nav>

        {/* Acción principal */}
        <Link
          href="/login"
          className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1426]"
        >
          Solicitar soporte
        </Link>

      </div>
    </header>


  )
}
