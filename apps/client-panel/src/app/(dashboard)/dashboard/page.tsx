export default function ClientDashboard() {
  return (
    <section className="flex min-h-full flex-col gap-6 bg-[#F1F5F9] px-6 pb-6 pt-20 text-[#0F172A]">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">Bienvenido a tu portal de Wanfix.</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-600">Aquí encontrarás la información y los servicios de tu cuenta.</p>
      </div>
    </section>
  );
}
