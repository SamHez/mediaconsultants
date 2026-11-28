# Utility pages

## Privacy policy `/privacy`

**Why it's needed:** the contact form collects personal data, and Uganda's Data Protection and Privacy Act, 2019 applies.

- Title: `Privacy Policy | Media Consultants Limited`. Add `noindex` only if the client prefers. Indexing is harmless.
- Content: who we are, what the form collects, why, where it's sent (the form service), how long it's kept, people's rights (access, correction, deletion), and how to contact us.
- Layout: a plain `PageHeader` (a light band behind the island, `narrow` so the title lines up with the text), then `Prose` in the narrow container. It shows a last-updated date.
- **The client must review the text.** It's drafted by us, but it isn't legal advice.

## 404 `*`

- Title: `Page not found | Media Consultants Limited`, with `noindex`.
- Layout: a `subtle` `Section` with `spacing="top"` holding one centred `rounded-2xl` card: a tinted compass `IconBox`, the H1 "We couldn't find that page", one line with the phone number, and buttons to Home, Services and Contact. Copy in `content/utility.ts`.
- The host must serve it with a **404 status**. Check this after deploying.

## Capability statement (Phase 2)

A downloadable PDF at `/capability-statement.pdf`, linked from About, Contact and the footer. It's a one- or two-page summary: overview, services, clients, team, registration and TIN, and contacts.
