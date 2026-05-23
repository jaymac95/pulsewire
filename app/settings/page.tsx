"use client";

import { Bell, Languages, Moon, Rows3, Sun } from "lucide-react";
import { useState } from "react";
import { NewsScopeControl } from "@/components/news-scope-control";
import { SourceCatalog } from "@/components/source-catalog";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useNewsPreferences } from "@/hooks/use-news-preferences";

export default function SettingsPage() {
  const [dark, setDark] = useState(false);
  const [density, setDensity] = useState("Comfortable");
  const { scope, setScope, countryCode, setCountryCode } = useNewsPreferences();

  function toggleDarkMode() {
    document.documentElement.classList.toggle("dark", !dark);
    setDark((value) => !value);
  }

  return (
    <div className="space-y-5">
      <header className="glass-panel rounded-[1.75rem] p-4">
        <p className="text-sm font-semibold uppercase text-primary">Control center</p>
        <h1 className="mt-2 text-[1.95rem] font-semibold leading-[1.05] tracking-normal">
          Settings
        </h1>
      </header>

      <section className="glass-panel rounded-[2rem] p-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {dark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            <div>
              <h2 className="font-semibold">Appearance</h2>
              <p className="text-sm text-muted-foreground">Dark and light reading modes.</p>
            </div>
          </div>
          <Button onClick={toggleDarkMode} size="sm" variant="outline">
            {dark ? "Dark" : "Light"}
          </Button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="px-1 font-semibold">News region</h2>
        <NewsScopeControl
          countryCode={countryCode}
          onCountryChange={setCountryCode}
          onScopeChange={setScope}
          scope={scope}
        />
      </section>

      <section className="glass-panel rounded-[2rem] p-5">
        <h2 className="font-semibold">Preferred categories</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.slice(1).map((category, index) => (
            <Button key={category} size="sm" variant={index < 3 ? "default" : "outline"}>
              {category}
            </Button>
          ))}
        </div>
      </section>

      <SourceCatalog />

      <section className="grid gap-4">
        <div className="glass-panel rounded-[2rem] p-5">
          <Bell className="h-5 w-5" />
          <h2 className="mt-3 font-semibold">Notifications</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Placeholder for topic alerts and narrative shifts.
          </p>
        </div>
        <div className="glass-panel rounded-[2rem] p-5">
          <Languages className="h-5 w-5" />
          <h2 className="mt-3 font-semibold">Language</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Placeholder for localized summaries.
          </p>
        </div>
      </section>

      <section className="glass-panel rounded-[2rem] p-5">
        <div className="flex items-center gap-3">
          <Rows3 className="h-5 w-5" />
          <h2 className="font-semibold">Content density</h2>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-full bg-muted p-1">
          {["Comfortable", "Compact"].map((value) => (
            <button
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium",
                density === value && "bg-background shadow-sm"
              )}
              key={value}
              onClick={() => setDensity(value)}
              type="button"
            >
              {value}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
