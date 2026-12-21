import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import CaseStudyPage from "@/components/CaseStudy";
import { ScrollProgress } from "@/components/ScrollFx";
import { caseStudies } from "@/lib/caseStudies";

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) return {};
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  return {
    title: `${study.title} — Case Study`,
    description: study.tagline,
    ...(siteUrl
      ? {
          alternates: {
            canonical: new URL(`/projects/${study.slug}`, siteUrl).toString(),
          },
        }
      : {}),
    openGraph: {
      title: `${study.title} — Case Study`,
      description: study.tagline,
      images: [{ url: study.image }],
      ...(siteUrl
        ? { url: new URL(`/projects/${study.slug}`, siteUrl).toString() }
        : {}),
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) notFound();

  return (
    <SmoothScroll startAtTop>
      <ScrollProgress />
      <Nav />
      <CaseStudyPage study={study} />
    </SmoothScroll>
  );
}
