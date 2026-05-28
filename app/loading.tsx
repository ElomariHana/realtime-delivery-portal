import { Card, CardContent } from "@/components/ui/card";

export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-50 p-6 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-4">
        <div className="h-8 w-64 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
        <div className="grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <Card key={item}>
              <CardContent className="p-5">
                <div className="h-5 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                <div className="mt-4 h-10 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
