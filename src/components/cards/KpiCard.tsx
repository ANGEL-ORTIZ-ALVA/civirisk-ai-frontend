import { IconType } from "react-icons";

type KpiCardProps = {
  title: string;
  value: string | number;
  description?: string;
  icon: IconType;
};

export function KpiCard({
  title,
  value,
  description,
  icon: Icon,
}: KpiCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <Icon className="text-xl" />
        </div>
      </div>

      {description && (
        <p className="mt-5 text-sm leading-relaxed text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}