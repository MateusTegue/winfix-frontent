"use client";

import { clearAuthSession, getPortalRole, login, LoginForm } from "@soporte/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  async function handleLogin(email: string, password: string) {
    const result = await login(email, password, process.env.NEXT_PUBLIC_API_URL);
    if (getPortalRole(result.user?.role?.name) !== "client") {
      clearAuthSession();
      throw new Error("Esta cuenta no tiene acceso al portal de clientes.");
    }
    router.replace("/service-appointment");
  }

  return <LoginForm onLogin={handleLogin} />;
}
