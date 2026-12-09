import { createCn } from "cn/config"

// A caller's bg-* color replaces a component's gradient fill (bg-linear-*),
// so `<Button className="bg-foreground">` paints the color, not the gradient.
export const cn = createCn({
  extend: {
    conflictingClassGroups: {
      "bg-color": ["bg-image"],
    },
  },
})
