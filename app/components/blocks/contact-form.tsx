import { HugeiconsIcon } from "@hugeicons/react"
import {
  Alert02Icon,
  CheckmarkCircle02Icon,
  Loading03Icon,
  SentIcon,
} from "@hugeicons/core-free-icons"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"

import { Alert, AlertDescription, AlertTitle } from "~/components/ui/alert"
import { Button } from "~/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "~/components/ui/field"
import { Input } from "~/components/ui/input"
import { NativeSelect, NativeSelectOption } from "~/components/ui/native-select"
import { Textarea } from "~/components/ui/textarea"
import { site } from "~/content/site"
import {
  contactSchema,
  serviceOptions,
  type ContactValues,
} from "~/lib/contact-schema"

type ContactFormProps = {
  /** Preselected service, from ?service= on the URL. */
  defaultService?: ContactValues["service"]
}

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent"; email: string }
  | { state: "error" }

/** Posts the enquiry to the PHP endpoint. Throws if it was not accepted. */
async function sendEnquiry(values: ContactValues, openedAt: number) {
  const response = await fetch("/api/contact.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...values,
      // Spam check: people rarely submit within a couple of seconds of
      // opening the form.
      elapsed: openedAt ? Date.now() - openedAt : 0,
    }),
  })
  if (!response.ok) throw new Error(`Request failed: ${response.status}`)
}

/** Contact form. Posts JSON to the PHP endpoint on the same host. */
export function ContactForm({ defaultService = "general" }: ContactFormProps) {
  const [status, setStatus] = useState<Status>({ state: "idle" })
  const [openedAt, setOpenedAt] = useState(0)

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      organisation: "",
      email: "",
      phone: "",
      service: defaultService,
      message: "",
      website: "",
    },
  })

  async function onSubmit(values: ContactValues) {
    setStatus({ state: "sending" })
    try {
      await sendEnquiry(values, openedAt)
      setStatus({ state: "sent", email: values.email })
      reset({
        name: "",
        organisation: "",
        email: values.email,
        phone: "",
        service: values.service,
        message: "",
      })
    } catch {
      setStatus({ state: "error" })
    }
  }

  function onInvalid(fieldErrors: typeof errors) {
    const first = Object.keys(fieldErrors)[0] as keyof ContactValues | undefined
    if (first) setFocus(first)
  }

  const sending = status.state === "sending"

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      onFocusCapture={() => {
        if (!openedAt) setOpenedAt(Date.now())
      }}
      className="flex flex-col gap-6"
    >
      <FieldGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="name">Full name</FieldLabel>
            <Input
              id="name"
              autoComplete="name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
            />
            {errors.name ? (
              <FieldError id="name-error">{errors.name.message}</FieldError>
            ) : null}
          </Field>

          <Field data-invalid={!!errors.organisation}>
            <FieldLabel htmlFor="organisation">
              Organisation (optional)
            </FieldLabel>
            <Input
              id="organisation"
              autoComplete="organization"
              aria-invalid={!!errors.organisation}
              aria-describedby={
                errors.organisation ? "organisation-error" : undefined
              }
              {...register("organisation")}
            />
            {errors.organisation ? (
              <FieldError id="organisation-error">
                {errors.organisation.message}
              </FieldError>
            ) : null}
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">Email address</FieldLabel>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
            {errors.email ? (
              <FieldError id="email-error">{errors.email.message}</FieldError>
            ) : null}
          </Field>

          <Field data-invalid={!!errors.phone}>
            <FieldLabel htmlFor="phone">Phone number (optional)</FieldLabel>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+256 …"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              {...register("phone")}
            />
            {errors.phone ? (
              <FieldError id="phone-error">{errors.phone.message}</FieldError>
            ) : null}
          </Field>
        </div>

        <Field data-invalid={!!errors.service}>
          <FieldLabel htmlFor="service">Service of interest</FieldLabel>
          <NativeSelect
            id="service"
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "service-error" : undefined}
            {...register("service")}
          >
            {serviceOptions.map((option) => (
              <NativeSelectOption key={option.value} value={option.value}>
                {option.label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          {errors.service ? (
            <FieldError id="service-error">{errors.service.message}</FieldError>
          ) : null}
        </Field>

        <Field data-invalid={!!errors.message}>
          <FieldLabel htmlFor="message">Project brief</FieldLabel>
          <Textarea
            id="message"
            rows={6}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
          {errors.message ? (
            <FieldError id="message-error">{errors.message.message}</FieldError>
          ) : null}
        </Field>

        {/* Honeypot: hidden from people and screen readers, bots fill it in. */}
        <div aria-hidden="true" className="sr-only">
          <label htmlFor="website">Leave this field empty</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>
      </FieldGroup>

      <div id="contact-status" aria-live="polite">
        {status.state === "sent" ? (
          <Alert variant="success">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} aria-hidden="true" />
            <AlertTitle>Thanks, your enquiry has been sent.</AlertTitle>
            <AlertDescription>
              We will reply to {status.email} as soon as we can.
            </AlertDescription>
          </Alert>
        ) : null}
        {status.state === "error" ? (
          <Alert variant="destructive">
            <HugeiconsIcon icon={Alert02Icon} aria-hidden="true" />
            <AlertTitle>Your enquiry could not be sent.</AlertTitle>
            <AlertDescription>
              Check your connection and try again, or WhatsApp us on{" "}
              {site.phone.display}.
            </AlertDescription>
          </Alert>
        ) : null}
      </div>

      <div>
        <Button type="submit" size="lg" disabled={sending}>
          {sending ? (
            <>
              <HugeiconsIcon
                icon={Loading03Icon}
                className="animate-spin"
                aria-hidden="true"
              />
              Sending…
            </>
          ) : (
            <>
              Submit enquiry
              <HugeiconsIcon
                icon={SentIcon}
                data-icon="inline-end"
                aria-hidden="true"
              />
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
