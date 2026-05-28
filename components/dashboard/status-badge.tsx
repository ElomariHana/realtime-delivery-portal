import { Badge } from "@/components/ui/badge";
import type { DeliveryStatus, DriverStatus } from "@/types/delivery";

const deliveryLabels: Record<DeliveryStatus, string> = {
  confirmed: "Confirmed",
  assigned: "Assigned",
  en_route: "En route",
  picked_up: "Picked up",
  delivered: "Delivered",
};

export function DeliveryBadge({ status }: { status: DeliveryStatus }) {
  const tone = status === "delivered" ? "live" : status === "en_route" || status === "picked_up" ? "info" : "warning";
  return <Badge tone={tone}>{deliveryLabels[status]}</Badge>;
}

export function DriverBadge({ status }: { status: DriverStatus }) {
  const tone = status === "online" ? "live" : status === "busy" ? "info" : status === "break" ? "warning" : "danger";
  return <Badge tone={tone}>{status}</Badge>;
}
