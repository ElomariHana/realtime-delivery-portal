import {
  Activity,
  Banknote,
  Bike,
  CheckCircle2,
  Clock3,
  DollarSign,
  MapPin,
  PackageCheck,
  RadioTower,
  Route,
  Truck,
  Users,
} from "@/components/icons";
import type { Driver, Metric, Order, TimelineStep } from "@/types/delivery";

export const timeline: TimelineStep[] = [
  { id: "confirmed", label: "Order confirmed", time: "09:20", completed: true },
  { id: "assigned", label: "Driver assigned", time: "09:24", completed: true },
  { id: "en_route", label: "Driver en route", time: "09:31", completed: true },
  { id: "picked_up", label: "Picked up", time: "09:45", completed: false },
  { id: "delivered", label: "Delivered", time: "10:12 ETA", completed: false },
];

export const drivers: Driver[] = [
  {
    id: "DRV-204",
    name: "Nora Bennett",
    phone: "+1 (415) 302-4418",
    avatar: "NB",
    vehicle: "E-bike courier",
    plate: "EB-9241",
    status: "busy",
    rating: 4.96,
    eta: "11 min",
    location: "Market St",
  },
  {
    id: "DRV-118",
    name: "Mason Reed",
    phone: "+1 (212) 808-3370",
    avatar: "MR",
    vehicle: "Toyota Prius",
    plate: "LGT-744",
    status: "online",
    rating: 4.88,
    eta: "6 min",
    location: "Ferry Building",
  },
  {
    id: "DRV-391",
    name: "Ava Chen",
    phone: "+1 (646) 531-0183",
    avatar: "AC",
    vehicle: "Cargo van",
    plate: "VAN-520",
    status: "break",
    rating: 4.91,
    eta: "24 min",
    location: "Mission Bay",
  },
  {
    id: "DRV-472",
    name: "Leo Morgan",
    phone: "+1 (718) 229-7751",
    avatar: "LM",
    vehicle: "Honda Civic",
    plate: "CVC-118",
    status: "online",
    rating: 4.82,
    eta: "15 min",
    location: "SoMa",
  },
];

export const orders: Order[] = [
  {
    id: "ORD-82914",
    customer: "Amelia Stone",
    pickup: "Blue Bottle Coffee",
    destination: "425 Mission St",
    status: "en_route",
    eta: "10:12",
    amount: "$32.40",
    driver: "Nora Bennett",
  },
  {
    id: "ORD-82908",
    customer: "Daniel Park",
    pickup: "Fresh Market",
    destination: "88 Spear St",
    status: "picked_up",
    eta: "09:58",
    amount: "$58.10",
    driver: "Mason Reed",
  },
  {
    id: "ORD-82897",
    customer: "Sofia Rivera",
    pickup: "Central Kitchen",
    destination: "1 Embarcadero",
    status: "assigned",
    eta: "10:26",
    amount: "$24.75",
    driver: "Leo Morgan",
  },
  {
    id: "ORD-82884",
    customer: "Noah Wilson",
    pickup: "Union Pharmacy",
    destination: "501 Brannan St",
    status: "delivered",
    eta: "09:35",
    amount: "$18.20",
    driver: "Ava Chen",
  },
];

export const adminMetrics: Metric[] = [
  { label: "Total orders", value: "12,842", change: "+18.4%", tone: "blue", icon: PackageCheck },
  { label: "Active deliveries", value: "284", change: "+9.1%", tone: "emerald", icon: Route },
  { label: "Online drivers", value: "736", change: "+31", tone: "amber", icon: Users },
  { label: "Revenue", value: "$148.2k", change: "+12.8%", tone: "rose", icon: DollarSign },
];

export const driverStats = [
  { label: "Completed", value: "18", icon: CheckCircle2 },
  { label: "Active hours", value: "6.4h", icon: Clock3 },
  { label: "Miles", value: "72.8", icon: Bike },
  { label: "Rating", value: "4.96", icon: Activity },
];

export const activityFeed = [
  "Nora Bennett accepted ORD-82914",
  "Route optimized for Downtown cluster",
  "Mason Reed marked package picked up",
  "Ava Chen completed pharmacy delivery",
  "Customer refund review opened for ORD-82851",
];

export const trackingPins = [
  { label: "Driver", icon: Truck, className: "left-[58%] top-[38%] bg-emerald-500" },
  { label: "Pickup", icon: MapPin, className: "left-[31%] top-[55%] bg-blue-500" },
  { label: "Dropoff", icon: RadioTower, className: "left-[76%] top-[64%] bg-rose-500" },
];

export const etaOverview = [
  { label: "Under 10 min", value: "42", icon: Clock3 },
  { label: "10-20 min", value: "87", icon: Truck },
  { label: "Delayed", value: "9", icon: Activity },
  { label: "Avg payout", value: "$9.84", icon: Banknote },
];
