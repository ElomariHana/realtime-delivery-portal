import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6 text-center dark:bg-slate-950">
      <div>
        <p className="text-sm font-medium text-slate-500">404</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">Page not found</h1>
        <p className="mt-2 text-sm text-slate-500">This dashboard route does not exist.</p>
        <Link href="/">
          <Button className="mt-6">Back home</Button>
        </Link>
      </div>
    </main>
  );
}
