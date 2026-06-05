import Link from "next/link";
import { FaShieldAlt, FaChartLine, FaMapMarkedAlt } from "react-icons/fa";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600">
          <FaShieldAlt className="text-3xl" />
        </div>

        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          CiviRisk AI
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-slate-300">
          Plataforma web para registrar reportes ciudadanos, visualizar
          incidentes y preparar análisis de riesgo urbano.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/login"
            className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Iniciar sesión
          </Link>

          <Link
            href="/register"
            className="rounded-xl border border-slate-600 px-6 py-3 font-medium text-slate-200 transition hover:bg-slate-800"
          >
            Crear cuenta
          </Link>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <FaChartLine className="mb-4 text-3xl text-blue-400" />
            <h2 className="font-semibold">Dashboard</h2>
            <p className="mt-2 text-sm text-slate-400">
              Base visual para KPIs e indicadores administrativos.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <FaMapMarkedAlt className="mb-4 text-3xl text-emerald-400" />
            <h2 className="font-semibold">Mapa</h2>
            <p className="mt-2 text-sm text-slate-400">
              Espacio preparado para integrar mapa interactivo después.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <FaShieldAlt className="mb-4 text-3xl text-amber-400" />
            <h2 className="font-semibold">Predicción</h2>
            <p className="mt-2 text-sm text-slate-400">
              Interfaz preparada para futuros modelos de riesgo.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}