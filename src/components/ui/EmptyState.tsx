import { IconType } from "react-icons";
import { FaInbox } from "react-icons/fa";

type EmptyStateProps = {
  title?: string;
  description?: string;
  icon?: IconType;
  action?: React.ReactNode;
};

export function EmptyState({
  title = "No hay información disponible",
  description = "Cuando existan registros, aparecerán en esta sección.",
  icon: Icon = FaInbox,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
        <Icon className="text-2xl" />
      </div>

      <h3 className="text-lg font-bold text-slate-900">{title}</h3>

      <p className="mt-2 max-w-md text-sm text-slate-500">{description}</p>

      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}