import { mockAlerts } from "@/data/mockAlerts";
import { Alert } from "@/types/alert";

export async function getAlerts(): Promise<Alert[]> {
  return mockAlerts;
}

export async function getActiveAlertsCount(): Promise<number> {
  return mockAlerts.length;
}