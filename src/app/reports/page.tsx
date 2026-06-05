import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FaCamera, FaClipboardList, FaMapMarkerAlt, FaPlus } from "react-icons/fa";
import { getReports } from "@/services/reports.service";

const reports = [
  {
    id: "REP-001",
    type: "Robo",
    location: "Av. Central 123",
    severity: "Alta",
    status: "Pendiente",
  },
  {
    id: "REP-002",
    type: "Accidente",
    location: "Jr. Los Pinos 450",
    severity: "Media",
    status: "Verificado",
  },
  {
    id: "REP-003",
    type: "Zona oscura",
    location: "Parque Norte",
    severity: "Baja",
    status: "En revisión",
  },
];

export default async function ReportsPage() {
  const reports = await getReports();
  return (
    <AppShell>
      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FaPlus />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">Nuevo reporte</h2>
              <p className="text-sm text-slate-500">
                Registro visual preparado para Supabase.
              </p>
            </div>
          </div>

          <form className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700">
                Tipo de incidente
              </label>
              <select className="mt-1 w-full rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                <option>Robo</option>
                <option>Accidente</option>
                <option>Zona oscura</option>
                <option>Emergencia</option>
              </select>
            </div>

           <div className="space-y-2">
                <Input label="Ubicación" placeholder="Ej. Av. Universitaria 123" />

                <button
                    type="button"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-600 transition hover:bg-blue-100"
                >
                    <FaMapMarkerAlt />
                    Usar mi ubicación actual
                </button>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Severidad
              </label>
              <select className="mt-1 w-full rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                <option>Baja</option>
                <option>Media</option>
                <option>Alta</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Descripción
              </label>
              <textarea
                rows={4}
                placeholder="Describe brevemente el incidente..."
                className="mt-1 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
            >
              <FaCamera />
              Adjuntar evidencia
            </button>

            <Button className="w-full" size="lg">
              Registrar reporte
            </Button>
          </form>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Reportes recientes
              </h2>
              <p className="text-sm text-slate-500">
                Datos simulados para validar la interfaz.
              </p>
            </div>

            <FaClipboardList className="text-2xl text-blue-600" />
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-4 py-3">Código</th>
                  <th className="px-4 py-3">Tipo</th>
                  <th className="px-4 py-3">Ubicación</th>
                  <th className="px-4 py-3">Severidad</th>
                  <th className="px-4 py-3">Estado</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {reports.map((report) => (
                  <tr key={report.id} className="hover:bg-slate-50">
                    <td className="px-4 py-4 font-medium text-slate-900">
                      {report.id}
                    </td>
                    <td className="px-4 py-4">{report.type}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <FaMapMarkerAlt className="text-slate-400" />
                        {report.location}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <Badge
                        variant={
                          report.severity === "Alta"
                            ? "danger"
                            : report.severity === "Media"
                              ? "warning"
                              : "success"
                        }
                      >
                        {report.severity}
                      </Badge>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="info">{report.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AppShell>
  );
}