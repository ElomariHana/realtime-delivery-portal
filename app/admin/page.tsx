import Link from "next/link";
import {
  BarChart3,
  Bell,
  Car,
  LayoutDashboard,
  MapPinned,
  Package,
  Search,
  Settings,
  ShoppingBag,
  Users,
} from "@/components/icons";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { DeliveryBadge, DriverBadge } from "@/components/dashboard/status-badge";
import { activityFeed, adminMetrics, drivers, orders } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Orders", icon: ShoppingBag },
  { label: "Drivers", icon: Car },
  { label: "Customers", icon: Users },
  { label: "Live Tracking", icon: MapPinned },
  { label: "Analytics", icon: BarChart3 },
  { label: "Settings", icon: Settings },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <aside className="hidden border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 lg:block">
          <Link href="/" className="mb-8 flex items-center gap-2 font-semibold">
            <span className="flex size-9 items-center justify-center rounded-md bg-slate-950 text-white dark:bg-white dark:text-slate-950">
              <Package className="size-5" />
            </span>
            RelayOps
          </Link>
          <nav className="grid gap-1">
            {nav.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900",
                    item.active && "bg-slate-950 text-white hover:bg-slate-950 dark:bg-white dark:text-slate-950 dark:hover:bg-white",
                  )}
                  href="#"
                >
                  <Icon className="size-4" />
                  {item.label}
                </a>
              );
            })}
          </nav>
        </aside>

        <section>
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
              <div>
                <h1 className="text-xl font-semibold">Admin dashboard</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">Operations overview and dispatch control.</p>
              </div>
              <div className="hidden w-full max-w-sm items-center gap-2 md:flex">
                <Search className="size-4 text-slate-400" />
                <Input className="h-9" placeholder="Search operations" />
              </div>
              <Button variant="outline" size="icon" aria-label="Notifications">
                <Bell className="size-4" />
              </Button>
            </div>
          </header>

          <div className="space-y-5 p-4 sm:p-6 lg:p-8">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {adminMetrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <Card key={metric.label}>
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-500 dark:text-slate-400">{metric.label}</span>
                        <Icon className="size-5 text-slate-400" />
                      </div>
                      <div className="mt-4 flex items-end justify-between">
                        <p className="text-3xl font-semibold">{metric.value}</p>
                        <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">{metric.change}</span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
              <Card>
                <CardHeader>
                  <CardTitle>Orders table</CardTitle>
                  <CardDescription>Newest orders across active service areas.</CardDescription>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                  <Table>
                    <THead>
                      <TR>
                        <TH>Order</TH>
                        <TH>Customer</TH>
                        <TH>Driver</TH>
                        <TH>Status</TH>
                        <TH>ETA</TH>
                        <TH>Amount</TH>
                      </TR>
                    </THead>
                    <TBody>
                      {orders.map((order) => (
                        <TR key={order.id}>
                          <TD className="font-medium">{order.id}</TD>
                          <TD>{order.customer}</TD>
                          <TD>{order.driver}</TD>
                          <TD><DeliveryBadge status={order.status} /></TD>
                          <TD>{order.eta}</TD>
                          <TD>{order.amount}</TD>
                        </TR>
                      ))}
                    </TBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {activityFeed.map((item) => (
                    <div key={item} className="flex gap-3">
                      <span className="mt-1 size-2 rounded-full bg-emerald-500" />
                      <p className="text-sm text-slate-600 dark:text-slate-300">{item}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Driver management</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                  <Table>
                    <THead>
                      <TR>
                        <TH>Driver</TH>
                        <TH>Status</TH>
                        <TH>Vehicle</TH>
                        <TH>Rating</TH>
                      </TR>
                    </THead>
                    <TBody>
                      {drivers.map((driver) => (
                        <TR key={driver.id}>
                          <TD>
                            <div className="flex items-center gap-3">
                              <Avatar initials={driver.avatar} />
                              <div>
                                <p className="font-medium">{driver.name}</p>
                                <p className="text-xs text-slate-500">{driver.id}</p>
                              </div>
                            </div>
                          </TD>
                          <TD><DriverBadge status={driver.status} /></TD>
                          <TD>{driver.vehicle}</TD>
                          <TD>{driver.rating}</TD>
                        </TR>
                      ))}
                    </TBody>
                  </Table>
                </CardContent>
              </Card>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-1">
                <ChartCard title="Analytics" description="Revenue, order density, and driver utilization." />
                <ChartCard title="Delivery status" description="Confirmed, assigned, en route, picked up, delivered." compact />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function ChartCard({ title, description, compact = false }: { title: string; description: string; compact?: boolean }) {
  const bars = compact ? [44, 62, 75, 56, 88] : [32, 58, 46, 70, 64, 90, 76, 84];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex h-48 items-end gap-3 rounded-md bg-slate-50 p-4 dark:bg-slate-900">
          {bars.map((height, index) => (
            <div key={`${height}-${index}`} className="flex flex-1 items-end">
              <div className="w-full rounded-t bg-slate-950 dark:bg-white" style={{ height: `${height}%` }} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
