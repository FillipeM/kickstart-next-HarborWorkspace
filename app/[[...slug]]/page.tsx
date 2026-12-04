import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";

import { getPage, isPreview } from "@/lib/contentstack";
import Page from "@/components/Page";
import Preview from "@/components/Preview";

type PageProps = {
  params: Promise<{ slug?: string[] }>;
};

function getPath(slug?: string[]): string {
  return slug?.length ? `/${slug.join("/")}` : "/";
}

// Share the lookup between generateMetadata and the page render.
const getPageForPath = cache(getPage);

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = getPath(slug);
  const page = await getPageForPath(path);

  if (!page) {
    notFound();
  }

  const title = page.seo?.seo_title?.trim() || page.title;
  const description =
    page.seo?.seo_description?.trim() || page.description || undefined;
  const imageUrl = page.seo?.social_sharing_image?.url;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      ...(imageUrl ? { images: [{ url: imageUrl }] } : {}),
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export default async function ContentPage({ params }: PageProps) {
  const { slug } = await params;
  const path = getPath(slug);
  const page = await getPageForPath(path);

  if (!page) {
    notFound();
  }

  if (isPreview) {
    return <Preview path={path} initialPage={page} />;
  }

  return <Page page={page} />;
}