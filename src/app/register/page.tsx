import Link from "next/link";
import { FaEnvelope, FaLock, FaShieldAlt, FaUser } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen bg-slate-100">
      <section className="hidden flex-1 flex-col justify-center bg-gradient-to-br from-blue-700 to-sky-500 px-16 text-white lg:flex">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/20">
          <FaShieldAlt className="text-3xl" />
        </div>

        <h1 className="max-w-xl text-5xl font-bold leading-tight">
          Crea tu cuenta en CiviRisk AI
        </h1>

        <p className="mt-5 max-w-lg text-lg text-blue-50">
          Accede a una interfaz preparada para reportes, mapas, predicción y
          gestión administrativa.
        </p>
      </section>

      <section className="flex flex-1 items-center justify-center px-6">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
              <FaShieldAlt className="text-2xl" />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Crear cuenta
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Registro visual preparado para Supabase Auth.
            </p>
          </div>

          <form className="space-y-4">
            <div className="relative">
              <Input
                label="Nombre completo"
                type="text"
                placeholder="Ej. Angel Ortiz"
                className="pl-10"
              />
              <FaUser className="absolute left-4 top-[39px] text-sm text-slate-400" />
            </div>

            <div className="relative">
              <Input
                label="Correo electrónico"
                type="email"
                placeholder="angel@correo.com"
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
                    Registrarme
                </Button>
            </Link>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            ¿Ya tienes cuenta?{" "}
            <Link
              href="/login"
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              Iniciar sesión
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}