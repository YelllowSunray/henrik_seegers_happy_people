import { Suspense } from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/site-header";
import { Section } from "@/components/section";
import { DonateSection } from "@/components/donate-section";
import { cmsText } from "@/lib/homepage-content";
import { fetchHomepageCmsForLocale } from "@/lib/homepage-content.server";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "donate" });
  const cms = await fetchHomepageCmsForLocale(locale);
  return buildPageMetadata({
    locale: locale as Locale,
    pathname: "/donaties",
    title: cmsText(cms?.donate.title, t("title")),
    description: cmsText(cms?.donate.lead, t("lead")),
  });
}

export default async function DonatiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const cms = await fetchHomepageCmsForLocale(locale);

  return (
    <>
      <SiteHeader variant="solid" />
      <Section tone="deep">
        <Suspense fallback={null}>
          <DonateSection
            copy={cms?.donate}
            titleAs="h1"
            returnPath="/donaties"
          />
        </Suspense>
      </Section>
    </>
  );
}
