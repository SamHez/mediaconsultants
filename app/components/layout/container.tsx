import { cn } from "~/lib/utils"

type ContainerProps = React.ComponentProps<"div"> & {
  size?: "site" | "narrow"
}

/** Max width and side gutter. All section content sits inside one. */
export function Container({
  size = "site",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-(--gutter)",
        size === "site" ? "max-w-site" : "max-w-narrow",
        className
      )}
      {...props}
    />
  )
}
