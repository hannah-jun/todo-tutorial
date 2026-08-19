"use client";

import { TODO_FILTERS, type TodoFilter } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TodoFilterProps {
  value: TodoFilter;
  onChange: (filter: TodoFilter) => void;
}

export function TodoFilter({ value, onChange }: TodoFilterProps) {
  return (
    <div
      role="radiogroup"
      aria-label="필터"
      className="inline-flex gap-0.5 rounded-full bg-muted/70 p-0.5"
    >
      {TODO_FILTERS.map((item) => {
        const selected = item.value === value;
        return (
          <Button
            key={item.value}
            type="button"
            size="sm"
            variant="ghost"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(item.value)}
            className={cn(
              "rounded-full px-2.5",
              selected
                ? "bg-background text-foreground shadow-sm hover:bg-background"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {item.label}
          </Button>
        );
      })}
    </div>
  );
}
