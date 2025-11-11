"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

const themes = [
  { key: "system", icon: Monitor, label: "System" },
  { key: "light", icon: Sun, label: "Light" },
  { key: "dark", icon: Moon, label: "Dark" },
];

export function MobileThemeSwitcher(
  props: React.HTMLAttributes<HTMLDivElement> & {
    className?: string;
  }
) {
    const { setTheme, theme } = useTheme();

  return (
    <div {...props} className={cn("flex gap-2 rounded-md", props.className)}>
      {themes.map(({ key, icon: Icon, label }) => (
        <Button
          key={key}
          variant="ghost"
          size="sm"
          className={cn(
              "flex-1 px-2 py-1.5 hover:bg-accent transition-colors flex flex-col items-center gap-0.5 rounded-lg min-h-[48px]",
              theme === key && "bg-accent text-accent-foreground"
          )}
          onClick={() => setTheme(key)}
        >
          <Icon className="h-4 w-4" />
          <span className="text-xs font-medium">{label}</span>
        </Button>
      ))}
    </div>
  );
}