import { Navigation, Plus, Minus } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { trackingPins } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function MapPanel({ large = false }: { large?: boolean }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900",
        large ? "min-h-[540px]" : "min-h-[360px]",
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(100,116,139,.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(100,116,139,.18)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute left-[12%] top-[20%] h-[72%] w-[78%] rounded-[42%] border-2 border-dashed border-blue-400/60" />
      <div className="absolute left-[28%] top-[46%] h-2 w-[50%] rotate-12 rounded-full bg-emerald-500/70 shadow-[0_0_22px_rgba(16,185,129,.55)]" />
      <div className="absolute left-4 top-4 flex gap-2">
        <Button size="icon" variant="outline" aria-label="Zoom in">
          <Plus className="size-4" />
        </Button>
        <Button size="icon" variant="outline" aria-label="Zoom out">
          <Minus className="size-4" />
        </Button>
      </div>
      <div className="absolute right-4 top-4 rounded-md border border-slate-200 bg-white/90 px-3 py-2 text-xs font-medium text-slate-600 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-950/90 dark:text-slate-300">
        Live refresh: 2s
      </div>
      {trackingPins.map((pin) => {
        const Icon = pin.icon;
        return (
          <div key={pin.label} className={cn("absolute flex items-center gap-2", pin.className)}>
            <span className="flex size-10 items-center justify-center rounded-full text-white shadow-lg ring-4 ring-white/80 dark:ring-slate-950/80">
              <Icon className="size-5" />
            </span>
            <span className="rounded-md bg-white px-2 py-1 text-xs font-medium text-slate-700 shadow-sm dark:bg-slate-950 dark:text-slate-200">
              {pin.label}
            </span>
          </div>
        );
      })}
      <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-md bg-slate-950 px-3 py-2 text-sm font-medium text-white shadow-lg dark:bg-white dark:text-slate-950">
        <Navigation className="size-4" />
        Optimized route active
      </div>
    </div>
  );
}
