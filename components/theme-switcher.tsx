"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Monitor, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsClient } from "@uidotdev/usehooks";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const themes = [
  { key: "system", icon: Monitor, label: "System" },
  { key: "light", icon: Sun, label: "Light" },
  { key: "dark", icon: Moon, label: "Dark" },
];

export function ThemeSwitcher(
  props: React.HTMLAttributes<HTMLDivElement> & {
    className?: string;
  }
) {
  const { setTheme, resolvedTheme } = useTheme();
  const isClient = useIsClient();

  // Prevent hydration mismatch by not rendering until client-side
  if (!isClient) {
    return (
      <div {...props} className={cn("rounded-md", props.className)}>
        <Button variant="ghost" size="sm" className="p-0 hover:bg-accent" disabled>
          <Monitor className="h-4 w-4" />
          <ChevronDown className="h-3 w-3 ml-1" />
        </Button>
      </div>
    );
  }

  const currentTheme = themes.find((t) => t.key === resolvedTheme);
  const CurrentIcon = currentTheme?.icon || Monitor;

  return (
    <div {...props} className={cn("rounded-md", props.className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="p-0 hover:bg-accent">
            <CurrentIcon className="h-4 w-4" />
            <ChevronDown className="h-3 w-3 ml-1" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {themes.map(({ key, icon: Icon, label }) => (
            <DropdownMenuItem
              key={key}
              onClick={() => setTheme(key)}
              className={cn(
                "flex items-center gap-2",
                resolvedTheme === key && isClient && "bg-accent"
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}