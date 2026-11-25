import { cn } from "~/lib/utils"

type ProseProps = React.ComponentProps<"div">

/** Long-form text such as the privacy policy and, later, Insights posts. */
export function Prose({ className, ...props }: ProseProps) {
  return (
    <div
      className={cn(
        "flex max-w-prose flex-col gap-5 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-6 [&_h2]:text-h3 [&_h3]:mt-2 [&_h3]:text-lg [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6",
        className
      )}
      {...props}
    />
  )
}
