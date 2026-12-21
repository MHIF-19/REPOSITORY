import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import ProjectArchive from "@/components/ProjectArchive";
import { ScrollProgress } from "@/components/ScrollFx";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  title: "All Projects",
  description:
    "Selected machine learning, data analysis, deep learning, and computer vision work by Muhammad Hammad.",
  ...(siteUrl
    ? { alternates: { canonical: new URL("/projects", siteUrl).toString() } }
    : {}),
};

export default function ProjectsPage() {
  return (
    <SmoothScroll startAtTop>
      <ScrollProgress />
      <Nav />
      <ProjectArchive />
    </SmoothScroll>
  );
}
