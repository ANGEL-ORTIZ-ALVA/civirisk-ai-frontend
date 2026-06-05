"use client";

import { usePathname } from "next/navigation";
import { FaBell, FaQuestionCircle, FaSearch, FaUserCircle } from "react-icons/fa";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/reports": "Reportes ciudadanos",
  "/map": "Mapa de incidentes",
  "/prediction": "Predicción de riesgo",
  "/alerts": "Alertas recientes",
  "/settings": "Configuración",
};

export function Header() {
  const pathname = usePathname();

  const title = pageTitles[pathname] ?? "CiviRisk AI";

  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-6 backdrop-blur">
      <div>
        <h1 className="text-xl font-bold text-slate-900">{title}</h1>
        <p className="text-sm text-slate-500">
          Sistema interactivo de reporte, monitoreo y análisis de riesgo
          ciudadano.
        </p>
      </div>

      <div className="hidden items-center gap-3 md:flex">
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400" />
          <input
            type="text"
            placeholder="Buscar..."
            className="w-64 rounded-2xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50">
          <FaBell />
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            3
          </span>
        </button>

        <button className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50">
          <FaQuestionCircle />
        </button>

        <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
          <FaUserCircle className="text-3xl text-slate-300" />

          <div className="text-right">
            <p className="text-sm font-semibold text-slate-800">Admin</p>
            <p className="text-xs text-slate-500">Administrador</p>
          </div>
        </div>
      </div>
    </header>
  );
}