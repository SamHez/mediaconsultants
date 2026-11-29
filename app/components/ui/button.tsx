import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "~/lib/utils"

const buttonVariants = cva(
  [
    "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-transparent text-sm font-medium whitespace-nowrap transition-colors duration-150 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    // A trailing icon (an arrow, the send icon) marked data-icon="inline-end"
    // nudges forward on hover, like ArrowLink. Leading icons stay put.
    "[&_svg[data-icon=inline-end]]:transition-transform [&_svg[data-icon=inline-end]]:duration-150 hover:[&_svg[data-icon=inline-end]]:translate-x-0.5",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        // The main call to action: orange with a navy label. One per view.
        cta: "bg-cta text-cta-foreground hover:bg-cta-hover",
        secondary: "bg-secondary text-secondary-foreground hover:bg-primary/10",
        // No fill of its own: it takes the colour of whatever it sits on.
        outline:
          "border-input bg-transparent text-foreground hover:bg-foreground/5",
        ghost: "text-foreground hover:bg-muted",
        link: "h-auto rounded-none p-0 text-primary underline-offset-4 hover:underline",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        // For use on navy (inverse) bands.
        inverse: "bg-white text-primary hover:bg-secondary",
        "inverse-outline": "border-white/60 text-white hover:bg-white/10",
      },
      size: {
        sm: "h-9 px-4",
        default: "h-11 px-6",
        lg: "h-12 px-7 text-base [&_svg:not([class*='size-'])]:size-5",
        icon: "size-11",
        "icon-sm": "size-9",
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
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
