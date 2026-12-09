"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "border-[0.5px] border-(--edge-check) bg-surface-field transition-[border-color,background-color] duration-100 not-data-disabled:not-data-checked:not-data-indeterminate:hover:border-(--edge-check-hover) data-checked:border-transparent data-checked:bg-brand data-checked:text-(--on-solid) data-indeterminate:border-transparent data-indeterminate:bg-brand data-indeterminate:text-(--on-solid) aria-invalid:border-destructive peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] outline-none group-has-disabled/field:opacity-50 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        <CheckIcon
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
