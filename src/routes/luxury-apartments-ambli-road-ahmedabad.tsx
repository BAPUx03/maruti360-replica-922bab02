import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site/LandingPage";
import { LANDING_PAGES } from "@/content/landing-pages";
import { getSeo } from "@/lib/seo.functions";
import { landingHead } from "@/lib/landing-page-seo";

const page = LANDING_PAGES.ambli;

export const Route = createFileRoute("/luxury-apartments-ambli-road-ahmedabad")({
  component: () => <LandingPage page={page} />,
  loader: () => getSeo({ data: { path: page.path } }),
  head: ({ loaderData }) => landingHead(page, loaderData),
});
