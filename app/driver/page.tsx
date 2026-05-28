import { Banknote, CheckCircle2, LocateFixed, Navigation, PackageCheck } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { DeliveryBadge } from "@/components/dashboard/status-badge";
import { PageShell } from "@/components/dashboard/page-shell";
import { driverStats, orders } from "@/lib/mock-data";

export default function DriverPage() {
  return (
    <PageShell title="Driver dashboard" description="Manage availability, current route, earnings, and delivery actions.">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Switch label="Online" />
        <Badge tone="live">GPS connected</Badge>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Current active delivery</CardTitle>
              <CardDescription>ORD-82914 - pickup from Blue Bottle Coffee</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-xs text-slate-500">Pickup</p>
                  <p className="mt-1 font-medium">Blue Bottle Coffee</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Destination</p>
                  <p className="mt-1 font-medium">425 Mission St</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">ETA</p>
                  <p className="mt-1 font-medium">10:12 AM</p>
                </div>
              </div>
              <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                <Button variant="outline">Accept delivery</Button>
                <Button variant="outline"><Navigation className="size-4" />Start route</Button>
                <Button variant="outline"><PackageCheck className="size-4" />Picked up</Button>
                <Button variant="success"><CheckCircle2 className="size-4" />Delivered</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Delivery history</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <THead>
                  <TR>
                    <TH>Order</TH>
                    <TH>Customer</TH>
                    <TH>Status</TH>
                    <TH>Amount</TH>
                  </TR>
                </THead>
                <TBody>
                  {orders.map((order) => (
                    <TR key={order.id}>
                      <TD className="font-medium">{order.id}</TD>
                      <TD>{order.customer}</TD>
                      <TD><DeliveryBadge status={order.status} /></TD>
                      <TD>{order.amount}</TD>
                    </TR>
                  ))}
                </TBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3">
            {driverStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label}>
                  <CardContent className="p-4">
                    <Icon className="mb-3 size-4 text-slate-500" />
                    <p className="text-2xl font-semibold">{stat.value}</p>
                    <p className="text-xs text-slate-500">{stat.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Earnings summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                  <Banknote className="size-5" />
                </span>
                <div>
                  <p className="text-3xl font-semibold">$186.40</p>
                  <p className="text-sm text-slate-500">Today including tips</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Live GPS status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between rounded-md bg-slate-50 p-4 dark:bg-slate-900">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <LocateFixed className="size-4 text-emerald-500" />
                  High accuracy
                </span>
                <span className="text-xs text-slate-500">Updated 2s ago</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
