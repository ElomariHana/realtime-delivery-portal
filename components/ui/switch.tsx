"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function Switch({ label = "Online" }: { label?: string }) {
  const [checked, setChecked] = useState(true);

  return (
    <button
      type="button"
      aria-pressed={checked}
      onClick={() => setChecked((value) => !value)}
      className="inline-flex items-center gap-3 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
    >
      <span
        className={cn(
          "relative h-5 w-9 rounded-full transition-colors",
          checked ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-4 rounded-full bg-white transition-transform",
            checked ? "translate-x-4" : "translate-x-0.5",
          )}
        />
      </span>
      {checked ? label : "Offline"}
    </button>
  );
}
