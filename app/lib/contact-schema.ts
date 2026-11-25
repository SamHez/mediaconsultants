import { z } from "zod"

/**
 * Service options in the contact form. The value is sent to the server and
 * must match the allow-list in public/api/contact.php.
 */
export const serviceOptions = [
  { value: "media-placement-pr", label: "Media placement and PR" },
  { value: "research-opinion-polls", label: "Research and opinion polls" },
  { value: "website-digital", label: "Website and digital" },
  { value: "branding-design", label: "Branding and design" },
  { value: "video-events", label: "Video and events" },
  { value: "general", label: "General inquiry" },
] as const

/** Maps a pillar page to the matching form option (used for ?service=). */
export const serviceByPillar: Record<
  string,
  (typeof serviceOptions)[number]["value"]
> = {
  "media-relations": "media-placement-pr",
  "research-reputation": "research-opinion-polls",
  "digital-branding": "website-digital",
  "production-events": "video-events",
}

const values = serviceOptions.map((o) => o.value) as [string, ...string[]]

/** Shared validation rules. The PHP endpoint applies the same limits. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(100, "Keep your name under 100 characters."),
  organisation: z
    .string()
    .trim()
    .max(150, "Keep this under 150 characters.")
    .optional(),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .max(150, "Keep your email under 150 characters.")
    .pipe(z.email("Enter a valid email address, such as name@company.co.ug.")),
  phone: z
    .string()
    .trim()
    .max(30, "Keep this under 30 characters.")
    .regex(/^[+0-9()\s-]*$/, "Use digits, spaces and + only.")
    .optional(),
  service: z.enum(values, { error: "Choose a service." }),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more, at least 20 characters.")
    .max(2000, "Keep your message under 2000 characters."),
  // Honeypot. Real visitors never see or fill it; bots do.
  website: z.string().optional(),
})

export type ContactValues = z.infer<typeof contactSchema>
