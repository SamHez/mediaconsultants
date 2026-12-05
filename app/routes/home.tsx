import { ClientMarquee } from "~/components/blocks/client-marquee"
import { FaqList } from "~/components/blocks/faq-list"
import { FooterCta } from "~/components/blocks/footer-cta"
import { HomeHero } from "~/components/blocks/home-hero"
import { HomeAbout } from "~/components/blocks/home-about"
import { InsightsSlider } from "~/components/blocks/insights-slider"
import { ProcessSteps } from "~/components/blocks/process-steps"
import { ServiceBento } from "~/components/blocks/service-bento"
import { TestimonialGrid } from "~/components/blocks/testimonial-grid"
import { WhyMcl } from "~/components/blocks/why-mcl"
import { partnerLogos, processTitle } from "~/content/company"
import { homeClients, homeFaq, homeProcess, homeServices } from "~/content/home"
import { photos } from "~/content/images"
import { testimonials, testimonialsCopy } from "~/content/testimonials"
import { pillars } from "~/content/services"
import { faqSchema, localBusinessSchema, websiteSchema } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

export function meta() {
  return buildMeta({
    title: "Media Consultants Limited | PR & Media Agency in Kampala, Uganda",
    description:
      "Kampala-based PR, media buying, research and digital agency. We help government institutions, schools and brands across Uganda get seen and trusted.",
    path: "/",
    jsonLd: [
      websiteSchema(),
      localBusinessSchema(),
      faqSchema([...homeFaq.items]),
    ],
  })
}

/** Home, laid out after the Flux reference (D35) in MCL's colours and type. */
export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeAbout />
      <ClientMarquee
        id="clients-title"
        title={homeClients.title}
        partners={partnerLogos}
      />
      <ServiceBento
        id="services-title"
        eyebrow={homeServices.eyebrow}
        title={homeServices.title}
        pillars={pillars}
        linkLabel={homeServices.cardLink}
      />
      <ProcessSteps
        id="process-title"
        eyebrow={homeProcess.eyebrow}
        title={processTitle}
        photo={{ ...photos.strategySession, alt: homeProcess.photoAlt }}
      />
      <WhyMcl id="why-title" />
      <TestimonialGrid
        id="testimonials-title"
        title={testimonialsCopy.title}
        lead={testimonialsCopy.lead}
        items={testimonials}
      />
      <FaqList
        id="faq-title"
        faqs={homeFaq.items}
        eyebrow={homeFaq.eyebrow}
        title={homeFaq.title}
        lead={homeFaq.lead}
        link={homeFaq.link}
        showArrow
      />
      <InsightsSlider />
      <FooterCta id="cta-title" />
    </>
  )
}
