import * as React from "react"
import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "rounded-field border-[0.5px] border-input bg-surface-field text-foreground shadow-(--shadow-field) transition-[border-color,box-shadow] duration-150 aria-invalid:border-destructive disabled:opacity-50 focus-visible:border-(--edge-check-hover) focus-visible:shadow-[var(--shadow-field),var(--focus-ring)] focus-visible:outline-none flex field-sizing-content min-h-16 w-full px-2.5 py-2 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-[13px]",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
