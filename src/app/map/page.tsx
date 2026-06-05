import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { FaExclamationCircle, FaMapMarkedAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function MapPage() {
  return (
    <AppShell>
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Mapa de incidentes
              </h2>
              <p className="text-sm text-slate-500">
                Placeholder preparado para integración futura con Leaflet.
              </p>
            </div>

            <Badge variant="info">Mapa en preparación</Badge>
          </div>

          <div className="relative flex h-[620px] items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:48px_48px] opacity-50" />

            <div className="relative z-10 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-600 text-white">
                <FaMapMarkedAlt className="text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Aquí irá el mapa interactivo
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-500">
                Luego otro integrante podrá conectar Leaflet, Firebase,
                Supabase o el backend correspondiente.
              </p>
            </div>

            <div className="absolute left-20 top-24 rounded-full bg-red-500 p-3 text-white shadow-lg">
              <FaMapMarkerAlt />
            </div>

            <div className="absolute right-32 top-40 rounded-full bg-amber-500 p-3 text-white shadow-lg">
              <FaMapMarkerAlt />
            </div>

            <div className="absolute bottom-28 left-1/3 rounded-full bg-blue-500 p-3 text-white shadow-lg">
              <FaMapMarkerAlt />
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">Leyenda</h3>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                Robo / emergencia
              </div>
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-amber-500" />
                Accidente
              </div>
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-blue-500" />
                Zona de observación
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">
              Alertas cercanas
            </h3>

            <div className="mt-5 space-y-4">
              {["Robo reportado", "Accidente reciente", "Zona oscura"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4"
                  >
                    <FaExclamationCircle className="text-red-500" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {item}
                      </p>
                      <p className="text-xs text-slate-500">
                        Registro simulado.
                      </p>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}