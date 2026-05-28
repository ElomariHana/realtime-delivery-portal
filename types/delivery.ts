import type { LucideIcon } from "@/components/icons";

export type DeliveryStatus =
  | "confirmed"
  | "assigned"
  | "en_route"
  | "picked_up"
  | "delivered";

export type DriverStatus = "online" | "busy" | "break" | "offline";

export type TimelineStep = {
  id: DeliveryStatus;
  label: string;
  time: string;
  completed: boolean;
};

export type Driver = {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  vehicle: string;
  plate: string;
  status: DriverStatus;
  rating: number;
  eta: string;
  location: string;
};

export type Order = {
  id: string;
  customer: string;
  pickup: string;
  destination: string;
  status: DeliveryStatus;
  eta: string;
  amount: string;
  driver: string;
};

export type Metric = {
  label: string;
  value: string;
  change: string;
  tone: "emerald" | "blue" | "amber" | "rose";
  icon: LucideIcon;
};
