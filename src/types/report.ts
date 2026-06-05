export type ReportSeverity = "Baja" | "Media" | "Alta";

export type ReportStatus = "Pendiente" | "Verificado" | "En revisión";

export type ReportType = "Robo" | "Accidente" | "Zona oscura" | "Emergencia";

export type Report = {
  id: string;
  code: string;
  type: ReportType;
  location: string;
  severity: ReportSeverity;
  status: ReportStatus;
  description?: string;
  createdAt: string;
};