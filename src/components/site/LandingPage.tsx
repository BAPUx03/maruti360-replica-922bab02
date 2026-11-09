import { Link } from "@tanstack/react-router";
import { Faqs } from "@/components/site/ResidencePage";
import { ResidenceLayout } from "@/components/site/ResidencePage";
import { IndexLinks } from "@/components/site/SeoIndexPage";
import type { LandingPageContent } from "@/content/landing-pages";

export function LandingPage({ page }: { page: LandingPageContent }) {
  return (
    <ResidenceLayout
      eyebrow={page.eyebrow}
      title={page.h1}
      intro={page.intro}
      image={page.image}
      imageAlt={page.imageAlt}
    >
      <section className="bg-surface px-5 py-16 md:px-10 md:py-24">
        <article className="mx-auto max-w-[1000px]">
          <nav
            aria-label="Breadcrumb"
            className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
          >
            <Link to="/" className="hover:text-gold">
              Home
            </Link>
            {page.parent && (
              <>
                {" / "}
                <Link to={page.parent.to} className="hover:text-gold">
                  {page.parent.label}
                </Link>
              </>
            )}
            {" / "}
            <span className="text-gold">{page.crumb}</span>
          </nav>

          {page.sections.map((section) => (
            <section key={section.heading} className="mt-14">
              <h2 className="font-display text-[24px] leading-snug text-foreground md:text-[34px]">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-5 max-w-[800px] text-[13px] leading-[2] text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-6 space-y-3">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-[13px] leading-[2] text-muted-foreground"
                    >
                      <span className="mt-[13px] h-px w-4 shrink-0 bg-gold" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="mt-12 flex flex-wrap gap-4">
            <Link to="/contact-us" className="btn-gold">
              Request Current Details
            </Link>
            <Link
              to="/site-visit"
              className="border border-gold/50 px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-gold transition-colors hover:bg-gold hover:text-surface"
            >
              Book a Site Visit
            </Link>
          </div>

          <div className="mt-16 text-center">
            <p className="eyebrow">Questions</p>
            <h2 className="mt-4 font-display text-[26px] text-foreground md:text-[36px]">
              Frequently Asked Questions
            </h2>
          </div>
          <Faqs items={page.faqs} />

          <div className="mt-14 border-t border-border pt-8">
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Explore More
            </h2>
            <div className="mt-4">
              <IndexLinks links={page.relatedLinks} />
            </div>
          </div>
        </article>
      </section>
    </ResidenceLayout>
  );
}
