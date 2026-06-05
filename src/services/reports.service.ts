import { mockReports } from "@/data/mockReports";
import { Report } from "@/types/report";

export async function getReports(): Promise<Report[]> {
  return mockReports;
}

export async function getReportById(id: string): Promise<Report | undefined> {
  return mockReports.find((report) => report.id === id);
}

export async function createReport(report: Omit<Report, "id" | "code" | "createdAt">) {
  console.log("Reporte preparado para guardar:", report);

  return {
    id: crypto.randomUUID(),
    code: "REP-MOCK",
    createdAt: new Date().toISOString(),
    ...report,
  };
}