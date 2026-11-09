import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site/LandingPage";
import { LANDING_PAGES } from "@/content/landing-pages";
import { getSeo } from "@/lib/seo.functions";
import { landingHead } from "@/lib/landing-page-seo";

const page = LANDING_PAGES.iskcon;

export const Route = createFileRoute("/4-bhk-flats-near-iskcon-ahmedabad")({
  component: () => <LandingPage page={page} />,
  loader: () => getSeo({ data: { path: page.path } }),
  head: ({ loaderData }) => landingHead(page, loaderData),
});
