import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site/LandingPage";
import { LANDING_PAGES } from "@/content/landing-pages";
import { getSeo } from "@/lib/seo.functions";
import { landingHead } from "@/lib/landing-page-seo";

const page = LANDING_PAGES.sgHighway;

export const Route = createFileRoute("/5-bhk-flats-sg-highway-ahmedabad")({
  component: () => <LandingPage page={page} />,
  loader: () => getSeo({ data: { path: page.path } }),
  head: ({ loaderData }) => landingHead(page, loaderData),
});
