import { FaSpinner } from "react-icons/fa";

type LoadingStateProps = {
  message?: string;
};

export function LoadingState({
  message = "Cargando información...",
}: LoadingStateProps) {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <FaSpinner className="mb-4 animate-spin text-3xl text-blue-600" />

      <p className="text-sm font-medium text-slate-600">{message}</p>
    </div>
  );
}