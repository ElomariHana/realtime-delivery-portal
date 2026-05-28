import { Clock3, Phone, Star, Truck } from "@/components/icons";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPanel } from "@/components/dashboard/map-panel";
import { PageShell } from "@/components/dashboard/page-shell";
import { timeline, drivers } from "@/lib/mock-data";

export default function TrackingPage() {
  const driver = drivers[0];

  return (
    <PageShell title="Customer tracking" description="Live order status, ETA, driver details, pickup, and destination.">
      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <MapPanel />
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <CardTitle>Order status</CardTitle>
                  <CardDescription>ORD-82914 from Blue Bottle Coffee to 425 Mission St</CardDescription>
                </div>
                <Badge tone="live">Live</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {timeline.map((step, index) => (
                  <div key={step.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span className={step.completed ? "size-3 rounded-full bg-emerald-500" : "size-3 rounded-full bg-slate-300 dark:bg-slate-700"} />
                      {index < timeline.length - 1 && <span className="h-10 w-px bg-slate-200 dark:bg-slate-800" />}
                    </div>
                    <div className="-mt-1 flex flex-1 items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium">{step.label}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{step.completed ? "Completed" : "Pending update"}</p>
                      </div>
                      <span className="text-xs font-medium text-slate-500">{step.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Estimated arrival</CardTitle>
              <CardDescription>Updated from driver GPS and route traffic.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-semibold">11</span>
                <span className="pb-1 text-sm text-slate-500">minutes</span>
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-md bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                <Clock3 className="size-4" />
                Arriving around 10:12 AM
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Driver information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Avatar initials={driver.avatar} className="size-12" />
                <div>
                  <p className="font-semibold">{driver.name}</p>
                  <p className="text-sm text-slate-500">{driver.id}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Phone</span>
                  <span className="flex items-center gap-2 font-medium"><Phone className="size-4" />{driver.phone}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Vehicle</span>
                  <span className="flex items-center gap-2 font-medium"><Truck className="size-4" />{driver.vehicle}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Plate</span>
                  <span className="font-medium">{driver.plate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Rating</span>
                  <span className="flex items-center gap-1 font-medium"><Star className="size-4 fill-amber-400 text-amber-400" />{driver.rating}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
