# Contact us `/contact`

**Job of the page:** make getting in touch effortless, by form, phone, WhatsApp or a visit.

## SEO

| Field | Value |
|---|---|
| Title | `Contact Us | Media Consultants Limited` |
| Description | `Talk to Media Consultants Limited. Plot 20, Old Kampala Road, Yiga Chambers, Kampala. Call or WhatsApp +256 703 641 137.` |
| H1 | Tell us about your project |
| Schema | ProfessionalService (address, geo coordinates, opening hours, telephone), BreadcrumbList |

## Layout

Two columns on desktop: the form takes 7 columns and the contact details 5. On mobile, the details come first (short) and the form follows.

Cards after the Flux layout (D35). Copy in `app/content/contact.ts`.

| # | Section | Block | Content |
|---|---|---|---|
| 1 | Page header | `PageHeader` | Photo header. Lead: send a brief and we will come back to you; call, WhatsApp or visit. |
| 2 | Form and details | `ContactForm` in a `rounded-2xl` card (7 columns) + `ContactDetails` (5 columns) on `surface-subtle` | Below |
| 3 | Credentials | `CredentialsPanel` | For procurement officers, in a card. No closing panel: it would repeat this page. |

## Form fields

| Field | Control | Rules |
|---|---|---|
| Full name | `Input` | Required, 2–100 characters |
| Organisation / company | `Input` | Optional |
| Email address | `Input type="email"` | Required, valid email |
| Phone number | `Input type="tel"` | Optional. Hint: "Include country code, e.g. +256…" |
| Service of interest | `NativeSelect` | Media placement & PR · Research & opinion polls · Website & digital · Branding & design · Video & events · General inquiry. Preselected from `?service=`. |
| Project brief / message | `Textarea` | Required, 20–2000 characters |
| (hidden) | honeypot | Must be empty |

- **Submit button:** "Send enquiry". It shows "Sending…" with a spinner and is disabled while sending.
- **Success:** an inline success alert reads "Thanks, your enquiry has been sent. We'll reply to [email] within one working day." The form resets.
- **Error:** an inline destructive alert reads "Your enquiry couldn't be sent. Check your connection and try again, or WhatsApp us on +256 703 641 137." The user's input is kept.
- **Validation:** fields are checked on blur and on submit. On submit, focus moves to the first invalid field.

## Contact details

Address (with a "Get directions" link to Google Maps), phone, WhatsApp (`https://wa.me/256703641137`), email, and hours (Mon–Fri 8:00 AM–5:30 PM EAT, Saturday by appointment). Each item uses `ContactMethod` with a copy button.
