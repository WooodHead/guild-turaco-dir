import { createFileRoute } from "@tanstack/react-router";
import { DirectoryView } from "../components/directory";
import { SiteShell } from "../components/shell";
import { PROD_ORIGIN } from "../lib/constants";
import { loadMessages } from "../lib/i18n";
import { buildNoImageSeoHead } from "../lib/seo-head";

export const Route = createFileRoute("/")({
  loader: async () => ({ m: await loadMessages("en") }),
  head: ({ loaderData }) => buildNoImageSeoHead({
    origin: PROD_ORIGIN, pathname: "/", locale: "en",
    title: loaderData?.m?.metaTitle || "GuildTuraco · 2026 Community, Membership & Forum Pricing Directory",
    description: loaderData?.m?.metaDesc || "Compare verified 2026 online community, membership site, customer forum, cohort, and association software pricing.",
  }),
  component: () => {
    const { m } = Route.useLoaderData();
    return <SiteShell locale="en" barePath="/" m={m}><DirectoryView locale="en" m={m} /></SiteShell>;
  },
});
