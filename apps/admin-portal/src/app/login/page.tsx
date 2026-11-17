"use client";

import { LoginForm, getPortalRole, login } from "@soporte/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  async function handleLogin(email: string, password: string) {
    const result = await login(email, password, process.env.NEXT_PUBLIC_API_URL);
    const role = getPortalRole(result.user?.role?.name);

    if (role === "admin") {
      router.replace("/dashboard");
      return;
    }

    if (role === "client") {
      router.push(
        `${process.env.NEXT_PUBLIC_CLIENT_PANEL_URL || "http://localhost:3002"}/dashboard`,
      );
    }
  }

  return <LoginForm onLogin={handleLogin} />;
}
