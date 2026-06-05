import Link from "next/link";
import { FaEnvelope, FaLock, FaShieldAlt } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen bg-slate-100">
      <section className="hidden flex-1 flex-col justify-center bg-slate-950 px-16 text-white lg:flex">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-600">
          <FaShieldAlt className="text-3xl" />
        </div>

        <h1 className="max-w-xl text-5xl font-bold leading-tight">
          Bienvenido a CiviRisk AI
        </h1>

        <p className="mt-5 max-w-lg text-lg text-slate-300">
          Plataforma para reportes ciudadanos, monitoreo de incidentes y
          análisis visual de riesgo.
        </p>
      </section>

      <section className="flex flex-1 items-center justify-center px-6">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
              <FaShieldAlt className="text-2xl" />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Iniciar sesión
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Accede al panel administrativo de CiviRisk AI.
            </p>
          </div>

          <form className="space-y-4">
            <div className="relative">
              <Input
                label="Correo electrónico"
                type="email"
                placeholder="admin@civirisk.ai"
                className="pl-10"
              />
              <FaEnvelope className="absolute left-4 top-[39px] text-sm text-slate-400" />
            </div>

            <div className="relative">
              <Input
                label="Contraseña"
                type="password"
                placeholder="••••••••"
                className="pl-10"
              />
              <FaLock className="absolute left-4 top-[39px] text-sm text-slate-400" />
            </div>

            <Link href="/dashboard" className="block">
                <Button type="button" className="w-full" size="lg">
                    Entrar
                </Button>
            </Link>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            ¿No tienes cuenta?{" "}
            <Link
              href="/register"
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              Crear cuenta
            </Link>
          </p>

          <p className="mt-4 text-center text-xs text-slate-400">
            Interfaz preparada para Supabase Auth.
          </p>
        </div>
      </section>
    </main>
  );
}