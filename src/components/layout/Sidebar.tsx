"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaBell,
  FaBrain,
  FaChartPie,
  FaClipboardList,
  FaCog,
  FaMapMarkedAlt,
  FaShieldAlt,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavItem } from "@/types/navigation";

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: FaChartPie,
  },
  {
    label: "Reportes",
    href: "/reports",
    icon: FaClipboardList,
  },
  {
    label: "Mapa",
    href: "/map",
    icon: FaMapMarkedAlt,
  },
  {
    label: "Predicción",
    href: "/prediction",
    icon: FaBrain,
  },
  {
  label: "Alertas",
  href: "/alerts",
  icon: FaBell,
    },
  {
    label: "Configuración",
    href: "/settings",
    icon: FaCog,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-72 flex-col border-r border-slate-200 bg-white lg:flex">
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
          <FaShieldAlt className="text-xl" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900">CiviRisk AI</h2>
          <p className="text-xs text-slate-500">Monitoreo ciudadano</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className="text-lg" />
              {item.label}
            </Link>
          );
        })}

        <div className="pt-4">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-center gap-2 text-amber-700">
              <FaBell />
              <p className="text-sm font-semibold">Alertas</p>
            </div>
            <p className="mt-2 text-xs text-amber-700">
              Módulo preparado para alertas recientes del sistema.
            </p>
          </div>
        </div>
      </nav>

      <div className="border-t border-slate-100 p-4">
        <Link
        href="/login"
        className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-600"
        >
        <FaSignOutAlt className="text-lg" />
        Cerrar sesión
        </Link>
      </div>
    </aside>
  );
}