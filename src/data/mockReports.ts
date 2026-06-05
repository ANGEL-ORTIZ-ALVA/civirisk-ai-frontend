import { Report } from "@/types/report";

export const mockReports: Report[] = [
  {
    id: "1",
    code: "REP-001",
    type: "Robo",
    location: "Av. Central 123",
    severity: "Alta",
    status: "Pendiente",
    description: "Reporte ciudadano simulado.",
    createdAt: "2026-06-04",
  },
  {
    id: "2",
    code: "REP-002",
    type: "Accidente",
    location: "Jr. Los Pinos 450",
    severity: "Media",
    status: "Verificado",
    description: "Reporte ciudadano simulado.",
    createdAt: "2026-06-04",
  },
  {
    id: "3",
    code: "REP-003",
    type: "Zona oscura",
    location: "Parque Norte",
    severity: "Baja",
    status: "En revisión",
    description: "Reporte ciudadano simulado.",
    createdAt: "2026-06-04",
  },
];