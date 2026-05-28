import Link from "next/link";
import { ArrowRight, BarChart3, MapPinned, Package, RadioTower, Truck } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const links = [
    { href: "/track", label: "Customer tracking", icon: MapPinned },
    { href: "/driver", label: "Driver dashboard", icon: Truck },
    { href: "/admin", label: "Admin dashboard", icon: BarChart3 },
    { href: "/live-tracking", label: "Live monitoring", icon: RadioTower },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold">
            <span className="flex size-9 items-center justify-center rounded-md bg-slate-950 text-white dark:bg-white dark:text-slate-950">
              <Package className="size-5" />
            </span>
            RelayOps
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link href="/register">
              <Button>Register</Button>
            </Link>
          </div>
        </nav>

        <div className="grid flex-1 items-center gap-8 py-10 lg:grid-cols-[1fr_480px]">
          <div>
            <p className="mb-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">Real-time delivery operations</p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Track every delivery, driver, route, and ETA from one clean workspace.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
              A production-quality frontend for logistics teams, drivers, customers, and live operations managers.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/admin">
                <Button size="lg">
                  Open dashboard <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/track">
                <Button size="lg" variant="outline">Track order</Button>
              </Link>
            </div>
          </div>

          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle>Project pages</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              {links.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between rounded-md border border-slate-200 p-4 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                  >
                    <span className="flex items-center gap-3 font-medium">
                      <Icon className="size-5 text-slate-500" />
                      {item.label}
                    </span>
                    <ArrowRight className="size-4 text-slate-400" />
                  </Link>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
