import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FaCog, FaDatabase, FaLock, FaUserShield } from "react-icons/fa";
import { EmptyState } from "@/components/ui";

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FaCog />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Configuración general
              </h2>
              <p className="text-sm text-slate-500">
                Datos visuales de administración del sistema.
              </p>
            </div>
          </div>

          <form className="grid gap-4 md:grid-cols-2">
            <Input label="Nombre del sistema" defaultValue="CiviRisk AI" />
            <Input label="Rol actual" defaultValue="Administrador" />
            <Input label="Correo de contacto" defaultValue="admin@civirisk.ai" />
            <Input label="Versión del frontend" defaultValue="1.0.0" />

            <div className="md:col-span-2">
              <Button>Guardar configuración</Button>
            </div>
          </form>
        </section>

        <section className="space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <FaUserShield className="mb-4 text-2xl text-blue-600" />
            <h3 className="font-bold text-slate-900">Autenticación</h3>
            <p className="mt-2 text-sm text-slate-500">
              Preparado para conectar Supabase Auth.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <FaDatabase className="mb-4 text-2xl text-emerald-600" />
            <h3 className="font-bold text-slate-900">Base de datos</h3>
            <p className="mt-2 text-sm text-slate-500">
              Preparado para conexión con Supabase.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <FaLock className="mb-4 text-2xl text-amber-600" />
            <h3 className="font-bold text-slate-900">Seguridad</h3>
            <p className="mt-2 text-sm text-slate-500">
              Pendiente de roles y protección de rutas.
            </p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}