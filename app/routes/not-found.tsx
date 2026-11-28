import { NotFound } from "~/components/blocks/not-found"
import { buildMeta } from "~/lib/seo"

export function meta() {
  return buildMeta({
    title: "Page not found | Media Consultants Limited",
    description:
      "The page you were looking for could not be found. Return to the Media Consultants Limited home page.",
    path: "/404",
    noindex: true,
  })
}

export default function NotFoundPage() {
  return <NotFound />
}
