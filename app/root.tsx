import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router"

import { HugeiconsIcon } from "@hugeicons/react"
import { Home01Icon } from "@hugeicons/core-free-icons"

import { Section } from "~/components/layout/section"
import { ButtonLink } from "~/components/shared/button-link"

import dmSansLatin from "@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2?url"
import generalSans from "~/assets/fonts/general-sans/GeneralSans-Variable.woff2?url"

import type { Route } from "./+types/root"
import { withLogoVersion } from "~/lib/asset-version"
import "./app.css"

export const links: Route.LinksFunction = () => [
  ...[dmSansLatin, generalSans].map((href) => ({
    rel: "preload",
    href,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous" as const,
  })),
  { rel: "icon", href: withLogoVersion("/favicon.ico"), sizes: "48x48" },
  {
    rel: "icon",
    href: withLogoVersion("/favicon-32.png"),
    type: "image/png",
    sizes: "32x32",
  },
  {
    rel: "icon",
    href: withLogoVersion("/favicon-192.png"),
    type: "image/png",
    sizes: "192x192",
  },
  { rel: "apple-touch-icon", href: withLogoVersion("/apple-touch-icon.png") },
]

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#181619" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404
  const title = notFound ? "We couldn’t find that page" : "Something went wrong"
  const details = notFound
    ? "The link may be out of date, or the page may have moved."
    : "An unexpected error occurred. Please refresh the page or try again shortly."

  return (
    <Section aria-labelledby="error-title">
      <div className="flex max-w-xl flex-col items-start gap-6 py-8">
        <h1 id="error-title" className="text-h1">
          {title}
        </h1>
        <p className="text-lead text-muted-foreground">{details}</p>
        {import.meta.env.DEV && error instanceof Error ? (
          <pre className="w-full overflow-x-auto rounded-md bg-muted p-4 text-sm">
            <code>{error.stack}</code>
          </pre>
        ) : null}
        <ButtonLink href="/">
          <HugeiconsIcon icon={Home01Icon} aria-hidden="true" />
          Go to the home page
        </ButtonLink>
      </div>
    </Section>
  )
}
