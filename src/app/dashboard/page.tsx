import { KpiCard } from "@/components/cards/KpiCard";
import { AppShell } from "@/components/layout/AppShell";
import {
  FaBell,
  FaClipboardList,
  FaExclamationTriangle,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <section className="rounded-3xl bg-gradient-to-r from-blue-600 to-sky-500 p-6 text-white shadow-sm">
          <h2 className="text-2xl font-bold">Resumen operativo</h2>
          <p className="mt-2 max-w-3xl text-sm text-blue-50">
            Vista general preparada para monitorear reportes ciudadanos,
            zonas críticas, alertas y riesgo urbano. Los datos actuales son
            simulados.
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            title="Reportes registrados"
            value="128"
            description="Total de reportes simulados."
            icon={FaClipboardList}
          />

          <KpiCard
            title="Zonas críticas"
            value="12"
            description="Áreas con mayor concentración."
            icon={FaMapMarkerAlt}
          />

          <KpiCard
            title="Alertas activas"
            value="7"
            description="Casos pendientes de revisión."
            icon={FaExclamationTriangle}
          />

          <KpiCard
            title="Notificaciones"
            value="3"
            description="Alertas recientes del sistema."
            icon={FaBell}
          />
        </section>

        <section className="grid gap-5 xl:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Tendencia de reportes
                </h3>
                <p className="text-sm text-slate-500">
                  Placeholder para gráfico futuro.
                </p>
              </div>

              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                Últimos 7 días
              </span>
            </div>

            <div className="flex h-72 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500">
              Aquí irá un gráfico del dashboard.
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">
              Nivel de riesgo general
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Simulación visual inicial.
            </p>

            <div className="mt-8 flex flex-col items-center">
              <div className="flex h-40 w-40 items-center justify-center rounded-full border-[14px] border-blue-500 bg-blue-50">
                <div className="text-center">
                  <p className="text-4xl font-bold text-slate-900">78</p>
                  <p className="text-xs text-slate-500">/100</p>
                </div>
              </div>

              <span className="mt-5 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
                Riesgo alto
              </span>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}