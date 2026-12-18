import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-[#f5f5f7] text-[#09090b] [a]:hover:bg-white",
        secondary:
          "border border-border bg-[#1c1c1f] text-foreground [a]:hover:bg-[#26262a]",
        destructive:
          "border border-[#ff8a6c]/20 bg-[#ff8a6c]/12 text-[#ff8a6c] focus-visible:ring-destructive/20 [a]:hover:bg-[#ff8a6c]/20",
        outline:
          "border-[#26262a] text-[#a1a1aa] [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost:
          "text-[#a1a1aa] hover:bg-white/6 hover:text-foreground",
        link: "text-[#9f8afc] underline-offset-4 hover:underline",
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
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
