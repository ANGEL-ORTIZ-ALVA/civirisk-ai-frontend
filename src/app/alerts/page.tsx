import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import {
  FaBell,
  FaExclamationTriangle,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import { getAlerts } from "@/services/alerts.service";

const alerts = [
  {
    title: "Robo reportado",
    location: "Av. Central 123",
    time: "Hace 2 min",
    level: "Alta",
  },
  {
    title: "Accidente vehicular",
    location: "Jr. Los Pinos 450",
    time: "Hace 8 min",
    level: "Media",
  },
  {
    title: "Zona oscura",
    location: "Parque Norte",
    time: "Hace 15 min",
    level: "Baja",
  },
];

export default async function AlertsPage() {
  const alerts = await getAlerts();
  return (
    <AppShell>
      <div className="space-y-6">
        <section className="rounded-3xl bg-gradient-to-r from-red-500 to-amber-500 p-6 text-white shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
              <FaBell className="text-2xl" />
            </div>

            <div>
              <h2 className="text-2xl font-bold">Alertas recientes</h2>
              <p className="mt-1 text-sm text-red-50">
                Vista preparada para mostrar incidentes críticos o eventos recientes.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Alertas activas</p>
            <h3 className="mt-2 text-4xl font-bold text-slate-900">7</h3>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Nivel alto</p>
            <h3 className="mt-2 text-4xl font-bold text-red-600">3</h3>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Pendientes</p>
            <h3 className="mt-2 text-4xl font-bold text-amber-600">4</h3>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">
            Registro de alertas
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Datos simulados para validar la interfaz.
          </p>

          <div className="mt-6 space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.title}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                    <FaExclamationTriangle />
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900">{alert.title}</h4>

                    <div className="mt-1 flex flex-wrap gap-3 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <FaMapMarkerAlt />
                        {alert.location}
                      </span>

                      <span className="flex items-center gap-1">
                        <FaClock />
                        {alert.time}
                      </span>
                    </div>
                  </div>
                </div>

                <Badge
                  variant={
                    alert.level === "Alta"
                      ? "danger"
                      : alert.level === "Media"
                        ? "warning"
                        : "success"
                  }
                >
                  {alert.level}
                </Badge>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}