export type AlertLevel = "Baja" | "Media" | "Alta";

export type Alert = {
  id: string;
  title: string;
  location: string;
  time: string;
  level: AlertLevel;
};