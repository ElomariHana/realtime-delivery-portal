import { Filter, Search } from "@/components/icons";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MapPanel } from "@/components/dashboard/map-panel";
import { PageShell } from "@/components/dashboard/page-shell";
import { DeliveryBadge, DriverBadge } from "@/components/dashboard/status-badge";
import { drivers, etaOverview, orders } from "@/lib/mock-data";

export default function LiveTrackingPage() {
  return (
    <PageShell title="Live tracking" description="Monitor active drivers, orders, ETAs, and route health in real time.">
      <div className="mb-5 grid gap-3 md:grid-cols-[1fr_auto_auto]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <Input className="pl-9" placeholder="Search by driver, order, pickup, or destination" />
        </div>
        <Button variant="outline"><Filter className="size-4" />Filter</Button>
        <Button>Dispatch view</Button>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
        <MapPanel large />
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>ETA overview</CardTitle>
              <CardDescription>Live delivery windows across the fleet.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {etaOverview.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-md border border-slate-200 p-3 dark:border-slate-800">
                    <Icon className="mb-3 size-4 text-slate-500" />
                    <p className="text-2xl font-semibold">{item.value}</p>
                    <p className="text-xs text-slate-500">{item.label}</p>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Multiple drivers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {drivers.map((driver) => (
                <div key={driver.id} className="flex items-center justify-between rounded-md border border-slate-200 p-3 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <Avatar initials={driver.avatar} />
                    <div>
                      <p className="text-sm font-medium">{driver.name}</p>
                      <p className="text-xs text-slate-500">{driver.location} - ETA {driver.eta}</p>
                    </div>
                  </div>
                  <DriverBadge status={driver.status} />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="mt-5">
        <CardHeader>
          <CardTitle>Active orders</CardTitle>
          <CardDescription>Filtered list of orders currently visible on the monitoring map.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {orders.map((order) => (
            <div key={order.id} className="rounded-md border border-slate-200 p-4 dark:border-slate-800">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="font-medium">{order.id}</p>
                <DeliveryBadge status={order.status} />
              </div>
              <p className="text-sm text-slate-500">{order.pickup}</p>
              <p className="mt-1 text-sm font-medium">{order.destination}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                <span>{order.driver}</span>
                <span>ETA {order.eta}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </PageShell>
  );
}
