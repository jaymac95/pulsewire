"use client";

import { Bookmark } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SaveButton({ initiallySaved = false }: { initiallySaved?: boolean }) {
  const [saved, setSaved] = useState(initiallySaved);

  return (
    <Button
      aria-label={saved ? "Unsave story" : "Save story"}
      className={cn(saved && "bg-primary text-primary-foreground hover:bg-primary/90")}
      onClick={() => setSaved((value) => !value)}
      size="icon"
      type="button"
      variant={saved ? "default" : "soft"}
    >
      <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
    </Button>
  );
}
