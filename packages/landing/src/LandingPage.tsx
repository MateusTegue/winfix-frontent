import { Footer } from "./Footer";
import { Header } from "./Header";

export { Footer } from "./Footer";
export { Header } from "./Header";

export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1" />
      <Footer />
    </div>
  );
}