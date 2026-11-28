/** Copy for the 404 page. */

import { site } from "~/content/site"

export const notFoundPage = {
  title: "We couldn’t find that page",
  lead: `The link may be out of date, or the page may have moved. Try one of these instead, or call us on ${site.phone.display}.`,
  actions: {
    home: "Go to the home page",
    services: "Our services",
    contact: "Contact us",
  },
} as const
