import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "font-medium tracking-[-0.01em] transition-[background-color,background-image,--tw-gradient-from,--tw-gradient-to,box-shadow,scale,color] duration-150 not-disabled:not-aria-disabled:active:scale-[0.98] group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent text-[13px] whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:outline-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-linear-to-b from-(--brand-from) to-(--brand-to) text-(--on-solid) shadow-(--shadow-solid) hover:from-(--brand-hover-from) hover:to-(--brand-hover-to) aria-expanded:from-(--brand-hover-from) aria-expanded:to-(--brand-hover-to)",
        outline: "bg-linear-to-b from-(--btn-from) to-(--btn-to) text-foreground shadow-[var(--inset-button),var(--shadow-button)] hover:from-(--btn-hover-from) hover:to-(--btn-hover-to) aria-expanded:from-(--btn-hover-from) aria-expanded:to-(--btn-hover-to)",
        secondary: "bg-linear-to-b from-(--btn-from) to-(--btn-to) text-foreground shadow-[var(--inset-button),var(--shadow-button)] hover:from-(--btn-hover-from) hover:to-(--btn-hover-to) aria-expanded:from-(--btn-hover-from) aria-expanded:to-(--btn-hover-to)",
        ghost: "text-muted-foreground hover:bg-surface-hover hover:text-foreground aria-expanded:bg-surface-hover aria-expanded:text-foreground",
        destructive: "bg-linear-to-b from-(--danger-from) to-(--danger-to) text-(--on-solid) shadow-(--shadow-solid) hover:from-(--danger-hover-from) hover:to-(--danger-hover-to) aria-expanded:from-(--danger-hover-from) aria-expanded:to-(--danger-hover-to)",
        link: "text-foreground underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-[7px] px-3 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-md px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-md px-2.5 text-[13px] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-[7px] px-3.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-md in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-md in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// The filled variants paint a gradient (background-image), which would hide a
// caller's own bg-<color>. For each such class (with its variants, e.g.
// hover:bg-muted), drop the gradient under the same variants.
const NOT_A_FILL =
  /^bg-(linear|radial|conic|none|clip|origin|fixed|local|scroll|repeat|no-repeat|cover|contain|auto|center|top|bottom|left|right|blend|size|position|\[url|\(image)/

function clearGradientFor(className: unknown) {
  if (typeof className !== "string") return undefined
  return className
    .split(/\s+/)
    .map((token) => {
      const i = token.lastIndexOf(":")
      const prefix = token.slice(0, i + 1)
      const base = token.slice(i + 1).replace(/^!/, "")
      return base.startsWith("bg-") && !NOT_A_FILL.test(base) ? `${prefix}bg-none` : null
    })
    .filter(Boolean)
    .join(" ")
}

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }), clearGradientFor(className))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
