import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router"

import { Section } from "~/components/layout/section"
import { ButtonLink } from "~/components/shared/button-link"

import dmSansLatin from "@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2?url"
import hostGroteskLatin from "@fontsource-variable/host-grotesk/files/host-grotesk-latin-wght-normal.woff2?url"

import type { Route } from "./+types/root"
import "./app.css"

export const links: Route.LinksFunction = () => [
  ...[dmSansLatin, hostGroteskLatin].map((href) => ({
    rel: "preload",
    href,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous" as const,
  })),
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
]

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#4462EF" />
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
        <ButtonLink href="/">Go to the home page</ButtonLink>
      </div>
    </Section>
  )
}
