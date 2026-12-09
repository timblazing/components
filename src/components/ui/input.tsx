import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "rounded-field border-[0.5px] border-input bg-surface-field text-foreground shadow-(--shadow-field) transition-[border-color,box-shadow] duration-150 aria-invalid:border-destructive disabled:opacity-50 focus-visible:border-(--edge-check-hover) focus-visible:shadow-[var(--shadow-field),var(--focus-ring)] focus-visible:outline-none h-8 w-full min-w-0 px-2.5 py-1 text-base outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed md:text-[13px]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
