import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FaBrain, FaChartLine, FaExclamationTriangle } from "react-icons/fa";

export default function PredictionPage() {
  return (
    <AppShell>
      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
              <FaBrain />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Parámetros de riesgo
              </h2>
              <p className="text-sm text-slate-500">
                Formulario visual para el futuro modelo ML.
              </p>
            </div>
          </div>

          <form className="space-y-4">
            <Input label="Zona o distrito" placeholder="Ej. Lima Norte" />

            <div>
              <label className="text-sm font-medium text-slate-700">
                Tipo de incidente predominante
              </label>
              <select className="mt-1 w-full rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                <option>Robo</option>
                <option>Accidente</option>
                <option>Emergencia</option>
                <option>Zona oscura</option>
              </select>
            </div>

            <Input label="Cantidad de reportes recientes" placeholder="Ej. 25" />

            <div>
              <label className="text-sm font-medium text-slate-700">
                Horario
              </label>
              <select className="mt-1 w-full rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                <option>Mañana</option>
                <option>Tarde</option>
                <option>Noche</option>
                <option>Madrugada</option>
              </select>
            </div>

            <Button className="w-full" size="lg">
              Simular predicción
            </Button>
          </form>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">
              Resultado estimado
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Visual referencial sin modelo conectado.
            </p>

            <div className="mt-10 flex flex-col items-center">
              <div className="flex h-52 w-52 items-center justify-center rounded-full border-[18px] border-red-500 bg-red-50">
                <div className="text-center">
                  <p className="text-5xl font-bold text-slate-900">82</p>
                  <p className="text-sm text-slate-500">/100</p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-full bg-red-50 px-5 py-2 text-sm font-bold text-red-600">
                <FaExclamationTriangle />
                Riesgo alto
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <FaChartLine className="text-2xl text-blue-600" />
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Variables consideradas
                </h2>
                <p className="text-sm text-slate-500">
                  Ejemplo para explicar el módulo.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                ["Frecuencia de reportes", "Alta"],
                ["Tipo de incidente", "Robo"],
                ["Horario crítico", "Noche"],
                ["Concentración geográfica", "Media"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-2xl bg-slate-50 p-4"
                >
                  <span className="text-sm text-slate-600">{label}</span>
                  <span className="text-sm font-bold text-slate-900">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}