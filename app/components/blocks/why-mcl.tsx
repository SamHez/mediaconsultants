import { Section } from "~/components/layout/section"
import { ContentIcon } from "~/components/shared/content-icon"
import { IconBox } from "~/components/shared/icon-box"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { advantages } from "~/content/company"
import { homeStats, homeWhy } from "~/content/home"
import { photos } from "~/content/images"

type WhyMclProps = { id: string }

/**
 * The navy proof section (layout after Flux, D35): centred heading, the four
 * advantages as raised cards, then a row of three true figures with a photo
 * behind the middle one. No testimonials until real quotes exist.
 */
export function WhyMcl({ id }: WhyMclProps) {
  return (
    <Section tone="inverse" aria-labelledby={id}>
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <h2 id={id} className="text-h2">
          {homeWhy.title}
        </h2>
        <p className="text-lead text-surface-inverse-foreground/75">
          {homeWhy.lead}
        </p>
      </div>

      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-6">
        {advantages.map((item) => (
          <li
            key={item.title}
            className="flex flex-col gap-4 rounded-2xl bg-surface-inverse-raised p-7 lg:p-8"
          >
            <IconBox>
              <ContentIcon name={item.icon} />
            </IconBox>
            <h3 className="text-h3">{item.title}</h3>
            <p className="max-w-md text-surface-inverse-foreground/75">
              {item.description}
            </p>
          </li>
        ))}
      </ul>

      <ul className="mt-4 grid gap-4 md:grid-cols-3 lg:mt-6 lg:gap-6">
        {homeStats.map((stat, index) => (
          <li
            key={stat.label}
            className="relative flex min-h-56 flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-surface-inverse-foreground/15 p-7 text-center"
          >
            {index === 1 ? (
              <>
                <div className="absolute inset-0">
                  <ResponsiveImage
                    {...photos.conferenceStage}
                    alt=""
                    ratio="fill"
                    square
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-surface-inverse/70"
                />
              </>
            ) : null}
            <span className="relative font-heading text-display">
              {stat.value}
            </span>
            <span className="relative max-w-60 text-sm text-surface-inverse-foreground/75">
              {stat.label}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
