import { FaExclamationTriangle } from "react-icons/fa";

type ErrorMessageProps = {
  title?: string;
  message?: string;
};

export function ErrorMessage({
  title = "Ocurrió un error",
  message = "No se pudo cargar la información. Intenta nuevamente.",
}: ErrorMessageProps) {
  return (
    <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-red-100">
          <FaExclamationTriangle />
        </div>

        <div>
          <h3 className="font-bold">{title}</h3>
          <p className="mt-1 text-sm">{message}</p>
        </div>
      </div>
    </div>
  );
}