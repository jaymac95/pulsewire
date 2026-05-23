"use client";

import { Globe2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { countries } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { NewsScope } from "@/hooks/use-news-preferences";

const scopeOptions: { value: NewsScope; label: string }[] = [
  { value: "country", label: "My country" },
  { value: "international", label: "International" },
  { value: "all", label: "All" }
];

export function NewsScopeControl({
  scope,
  countryCode,
  onScopeChange,
  onCountryChange
}: {
  scope: NewsScope;
  countryCode: string;
  onScopeChange: (scope: NewsScope) => void;
  onCountryChange: (countryCode: string) => void;
}) {
  return (
    <section className="glass-panel rounded-[1.5rem] p-3">
      <div className="grid grid-cols-3 gap-1 rounded-full bg-background/70 p-1 ring-1 ring-border/70">
        {scopeOptions.map((option) => (
          <button
            className={cn(
              "min-h-10 rounded-full px-2 text-[12px] font-semibold text-muted-foreground transition",
              scope === option.value && "bg-primary text-primary-foreground shadow-glow"
            )}
            key={option.value}
            onClick={() => onScopeChange(option.value)}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-primary/12 text-primary ring-1 ring-primary/20">
          {scope === "international" ? (
            <Globe2 className="h-4 w-4" />
          ) : (
            <MapPin className="h-4 w-4" />
          )}
        </div>
        <select
          aria-label="Choose country"
          className="h-10 min-w-0 flex-1 rounded-full border border-border bg-background/70 px-3 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/25"
          disabled={scope === "international"}
          onChange={(event) => onCountryChange(event.target.value)}
          value={countryCode}
        >
          {countries.map((country) => (
            <option key={country.code} value={country.code}>
              {country.name}
            </option>
          ))}
        </select>
        <Button
          className="shrink-0 px-3"
          onClick={() => onScopeChange(scope === "international" ? "country" : "international")}
          size="sm"
          variant="outline"
        >
          {scope === "international" ? "Local" : "Global"}
        </Button>
      </div>
    </section>
  );
}
