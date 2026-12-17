"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  sublabel?: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  buttonClassName?: string;
  menuClassName?: string;
  prefixLabel?: string;
}

export function CustomSelect({
  value,
  onChange,
  options,
  placeholder = "Chọn tùy chọn",
  ariaLabel,
  className,
  buttonClassName,
  menuClassName,
  prefixLabel,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const listboxId = useId();

  const selected = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "w-full inline-flex items-center justify-between gap-gutter-md bg-warm-ivory border border-light-outline-variant hover:border-light-primary text-charcoal font-body text-body-md px-gutter-md py-2 rounded-sm transition-colors duration-200 focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary cursor-pointer",
          open && "border-light-primary",
          buttonClassName
        )}
      >
        <span className="truncate text-left">
          {prefixLabel && (
            <span className="text-light-on-surface-variant font-normal mr-1.5">
              {prefixLabel}
            </span>
          )}
          <span>{selected ? selected.label : placeholder}</span>
        </span>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-light-primary shrink-0 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listboxId}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute left-0 right-0 mt-1.5 z-40 min-w-[210px] bg-soft-white border border-light-outline-variant rounded-sm shadow-lg py-1.5 max-h-64 overflow-y-auto",
              menuClassName
            )}
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <li key={opt.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={cn(
                      "w-full px-gutter-md py-2 text-left font-body text-body-md flex items-center justify-between gap-2 transition-colors cursor-pointer",
                      isSelected
                        ? "bg-warm-ivory text-light-primary font-medium"
                        : "text-charcoal hover:bg-warm-ivory"
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block truncate">{opt.label}</span>
                      {opt.sublabel && (
                        <span className="block text-body-sm text-light-on-surface-variant font-normal">
                          {opt.sublabel}
                        </span>
                      )}
                    </span>
                    {isSelected && (
                      <Check className="w-4 h-4 text-light-primary shrink-0" />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
