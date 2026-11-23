
export function Footer() {
  return (
    <footer id="contacto" className="w-full bg-[#0b1426] px-5 py-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-sm text-slate-400">
          © 2026 Winfix. Todos los derechos reservados.
        </p>

        <a
          href="mailto:contacto@winfix.com"
          className="text-sm text-slate-400 transition-colors hover:text-blue-400"
        >
          contacto@winfix.com
        </a>
      </div>
    </footer>
  );
}

