import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[7px] px-1.5 py-0.5 text-xs font-medium tracking-[-0.005em] whitespace-nowrap transition-[color,background-color,box-shadow] outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-invalid:outline-destructive [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "border border-(--tone)/18 bg-(--tone)/12 text-(--tone) shadow-(--shadow-badge) [--tone:var(--muted-foreground)] [--tone:var(--info)] [a]:hover:brightness-95",
        secondary: "border-[0.5px] border-(--edge-pill) bg-(--surface-pill) text-foreground [a]:hover:bg-surface-hover",
        destructive: "border border-(--tone)/18 bg-(--tone)/12 text-(--tone) shadow-(--shadow-badge) [--tone:var(--muted-foreground)] [--tone:var(--destructive)] [a]:hover:brightness-95",
        outline:
          "border-[0.5px] border-(--edge-pill) text-foreground [a]:hover:bg-surface-hover",
        ghost: "hover:bg-surface-hover hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
