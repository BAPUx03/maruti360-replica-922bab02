import { resolveSeo, seoHead, SITE } from "@/lib/seo-defaults";
import type { SeoMeta } from "@/lib/seo-defaults";
import type { LandingPageContent } from "@/content/landing-pages";

export function landingHead(page: LandingPageContent, override?: Partial<SeoMeta> | null) {
  const seo = resolveSeo(page.path, override);
  const breadcrumbs = [
    { name: "Home", item: `${SITE}/` },
    ...(page.parent ? [{ name: page.parent.label, item: `${SITE}${page.parent.to}` }] : []),
    { name: page.crumb, item: `${SITE}${page.path}` },
  ];

  return {
    ...seoHead(page.path, override),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: seo.title,
          description: seo.description,
          url: `${SITE}${page.path}`,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            ...crumb,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }),
      },
    ],
  };
}
