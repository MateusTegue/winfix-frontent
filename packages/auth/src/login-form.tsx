"use client";

import { useState, type FormEvent } from "react";

type LoginFormProps = {
  onLogin: (email: string, password: string) => Promise<void>;
};

export function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError("Ingresa tu correo y contraseña para continuar.");
      return;
    }
    if (!email.includes("@")) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      await onLogin(email.trim(), password);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "No fue posible iniciar sesión. Intenta nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="login-page flex min-h-screen items-center justify-center bg-white px-5">
      <section className="w-full max-w-[376px]">
        <div className="mb-10 flex items-center justify-center text-[#007BFF]">
          <h1 className="text-[28px] font-semibold tracking-[-1.5px]">Wanfix</h1>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="email">Correo electrónico</label>
          <div className="relative">
            <svg aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#94A3B8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20v-1.2a7 7 0 0 1 14 0V20z" />
            </svg>
            <input
              autoComplete="email"
              className="h-12 w-full rounded-full border border-[#94A3B8]/40 bg-white pl-10 pr-4 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#007BFF] focus:outline-none focus:ring-4 focus:ring-[#007BFF]/10"
              id="email" disabled={isSubmitting} onChange={(event) => setEmail(event.target.value)}
              placeholder="Dirección de correo" type="email" value={email}
            />
          </div>
          <label className="sr-only" htmlFor="password">Contraseña</label>
          <div className="relative">
            <svg aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#94A3B8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="5" y="10" width="14" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              <path d="M12 14v3" />
            </svg>
            <input
              autoComplete="current-password"
              className="h-12 w-full rounded-full border border-[#94A3B8]/40 bg-white pl-10 pr-12 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#007BFF] focus:outline-none focus:ring-4 focus:ring-[#007BFF]/10"
              id="password" disabled={isSubmitting} onChange={(event) => setPassword(event.target.value)}
              placeholder="Contraseña" type={showPassword ? "text" : "password"} value={password}
            />
            <button
              aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-[#64748B] hover:text-[#007BFF]"
              onClick={() => setShowPassword((visible) => !visible)} disabled={isSubmitting} type="button"
            >
              {showPassword ? (
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 9 7 9 7a16 16 0 0 1-3.1 3.7M6.2 6.2C3.6 8 2 12 2 12s4 7 10 7a10 10 0 0 0 4.1-.9"/></svg>
              ) : (
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
              )}
            </button>
          </div>
          <p className="pt-1 text-[13px] leading-[1.45] text-[#64748B]">
            Al iniciar sesión, aceptas los <a className="text-[#007BFF] underline underline-offset-2" href="#terminos">Términos de uso</a> y <a className="text-[#007BFF] underline underline-offset-2" href="#privacidad">Política de Privacidad</a> de Wanfix.
          </p>
          {error ? <p className="text-sm text-red-600" role="alert">{error}</p> : null}
          <div className="flex items-center justify-between pt-1 text-[13px]">
            <label className="flex cursor-pointer items-center gap-2 text-[#64748B]">
              <input
                checked={keepSignedIn}
                className="h-4 w-4 accent-[#007BFF]"
                onChange={(event) => setKeepSignedIn(event.target.checked)}
                type="checkbox"
              />
              <span>Mantener la sesión iniciada?</span>
            </label>
            <a className="text-[#007BFF] hover:underline" href="#registro">Registrarme</a>
          </div>
          <button className="h-11 w-full rounded-full bg-[#007BFF] text-sm font-semibold text-white transition hover:text-[#007BFF] hover:bg-white hover:border hover:border-[#007BFF] focus:outline-none  disabled:opacity-60" disabled={isSubmitting} type="submit">
            {isSubmitting ? "Iniciando sesión..." : "Iniciar sesión"}
          </button>
        </form>
        <div className="mt-5 flex items-center justify-center gap-2 text-[12px] text-[#007BFF]">
          <a className="inline-flex items-center gap-1.5 hover:underline" href="#google">
            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 12.23c0-.72-.06-1.25-.19-1.8H12v3.27h5.5a4.7 4.7 0 0 1-2.04 3.08l-.02.11 2.96 2.29.21.02c1.93-1.78 3-4.4 3-7.0Z"/><path d="M12 22c2.7 0 4.97-.89 6.62-2.42l-3.15-2.44c-.84.57-1.97.97-3.47.97-2.65 0-4.9-1.78-5.7-4.23l-.1.01-3.08 2.38-.04.1A10 10 0 0 0 12 22Z"/><path d="M6.3 13.88A6.03 6.03 0 0 1 6 12c0-.65.11-1.28.3-1.88l-.01-.13-3.12-2.42-.1.05A9.99 9.99 0 0 0 2 12c0 1.6.38 3.1 1.07 4.38l3.23-2.5Z"/><path d="M12 5.9c1.88 0 3.15.81 3.88 1.5l2.83-2.76C16.96 3.02 14.7 2 12 2a10 10 0 0 0-8.93 5.62l3.23 2.5C7.1 7.67 9.35 5.9 12 5.9Z"/></svg>
            Iniciar sesión con Google
          </a>
          <span aria-hidden="true" className="mx-1 h-4 w-px bg-[#94A3B8]" />
          <a className="inline-flex items-center gap-1.5 hover:underline" href="#facebook">
            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12a12 12 0 1 0-13.88 11.85v-8.38H7.08V12h3.04V9.36c0-3 1.79-4.66 4.52-4.66 1.31 0 2.68.24 2.68.24v2.95h-1.51c-1.49 0-1.95.92-1.95 1.87V12h3.32l-.53 3.47h-2.79v8.38A12 12 0 0 0 24 12Z"/></svg>
            Iniciar sesión con Facebook
          </a>
        </div>
      </section>
    </main>
  );
}