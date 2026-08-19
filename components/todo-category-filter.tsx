"use client";

import { CATEGORY_FILTERS, CATEGORY_META, type CategoryFilter } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// 카테고리 뱃지와 같은 색으로 점을 찍어, 필터 칩과 목록 뱃지의 색이 대응됨을 보여준다.
const CATEGORY_DOT_CLASS: Record<string, string> = {
  work: "bg-blue-500",
  personal: "bg-emerald-500",
  shopping: "bg-violet-500",
};

interface TodoCategoryFilterProps {
  value: CategoryFilter;
  onChange: (value: CategoryFilter) => void;
}

export function TodoCategoryFilter({
  value,
  onChange,
}: TodoCategoryFilterProps) {
  return (
    <div
      role="radiogroup"
      aria-label="카테고리 필터"
      className="flex flex-wrap gap-1.5"
    >
      {CATEGORY_FILTERS.map((item) => {
        const selected = item.value === value;
        const meta = item.value === "all" ? undefined : CATEGORY_META[item.value];

        return (
          <Button
            key={item.value}
            type="button"
            size="sm"
            variant={meta ? "outline" : selected ? "default" : "outline"}
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(item.value)}
            className={cn(
              "rounded-full",
              meta &&
                (selected
                  ? cn(meta.badgeClass, "border")
                  : "border-border text-muted-foreground hover:text-foreground")
            )}
          >
            {meta && (
              <span
                aria-hidden
                className={cn(
                  "size-1.5 rounded-full",
                  CATEGORY_DOT_CLASS[item.value]
                )}
              />
            )}
            {item.label}
          </Button>
        );
      })}
    </div>
  );
}
