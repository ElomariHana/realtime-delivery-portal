import Link from "next/link";
import { Chrome, Github, Package } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AuthPanel({ mode }: { mode: "login" | "register" }) {
  const isLogin = mode === "login";

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <section className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-4 py-8 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="hidden md:block">
          <div className="mb-8 flex items-center gap-2 font-semibold">
            <span className="flex size-9 items-center justify-center rounded-md bg-slate-950 text-white dark:bg-white dark:text-slate-950">
              <Package className="size-5" />
            </span>
            RelayOps
          </div>
          <h1 className="max-w-lg text-4xl font-semibold tracking-tight">
            Delivery visibility for modern logistics teams.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
            Manage live routes, dispatch work, driver availability, and customer-facing ETAs in one polished platform.
          </p>
          <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
            {["Live ETAs", "Driver GPS", "Order alerts", "Route health"].map((item) => (
              <div key={item} className="rounded-lg border border-slate-200 bg-white p-4 text-sm font-medium dark:border-slate-800 dark:bg-slate-900">
                {item}
              </div>
            ))}
          </div>
        </div>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>{isLogin ? "Welcome back" : "Create your account"}</CardTitle>
            <CardDescription>
              {isLogin ? "Log in to continue monitoring deliveries." : "Start managing real-time delivery operations."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              {!isLogin && (
                <label className="grid gap-2 text-sm font-medium">
                  Full name
                  <Input placeholder="Nora Bennett" />
                </label>
              )}
              <label className="grid gap-2 text-sm font-medium">
                Email
                <Input type="email" placeholder="you@company.com" />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Password
                <Input type="password" placeholder="password" />
              </label>
              <Button type="button" size="lg" className="mt-2">
                {isLogin ? "Log in" : "Create account"}
              </Button>
            </form>

            <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
              <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              OR
              <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Button variant="outline" type="button">
                <Chrome className="size-4" />
                Google
              </Button>
              <Button variant="outline" type="button">
                <Github className="size-4" />
                GitHub
              </Button>
            </div>

            <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
              {isLogin ? "Need an account?" : "Already have an account?"}{" "}
              <Link className="font-medium text-slate-950 dark:text-white" href={isLogin ? "/register" : "/login"}>
                {isLogin ? "Register" : "Log in"}
              </Link>
            </p>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
