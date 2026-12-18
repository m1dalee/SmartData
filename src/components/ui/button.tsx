import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-transparent text-sm font-semibold tracking-[-0.01em] whitespace-nowrap transition-all outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-40 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 active:not-aria-[haspopup]:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-[#f5f5f7] text-[#09090b] hover:bg-white",
        gradient:
          "bg-aurora text-[#09090b] shadow-[0_10px_36px_-12px_rgba(159,138,252,0.75)] hover:brightness-110",
        outline:
          "border-[#26262a] bg-transparent text-foreground hover:border-[#3a3a40] hover:bg-[#141416]",
        secondary:
          "border border-white/5 bg-[#1c1c1f] text-foreground hover:bg-[#26262a]",
        ghost: "text-[#a1a1aa] hover:bg-white/6 hover:text-foreground",
        destructive:
          "border border-[#ff8a6c]/20 bg-[#ff8a6c]/12 text-[#ff8a6c] hover:bg-[#ff8a6c]/20",
        link: "text-[#9f8afc] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 gap-2 px-5",
        xs: "h-7 gap-1 px-3 text-xs",
        sm: "h-8 gap-1.5 px-4 text-[0.8125rem] [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2 px-6 text-[0.9375rem]",
        icon: "size-10",
        "icon-xs": "size-6",
        "icon-sm": "size-8",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
