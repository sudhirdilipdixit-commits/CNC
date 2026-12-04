import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { sanityFetch } from "@/sanity/lib/client";
import { homepageAtlasQuery, latestBlogPostsQuery } from "@/sanity/lib/queries";
import AtlasHomeClient from "@/components/atlas/AtlasHomeClient";
import type { HomepageAtlasData, AtlasBlogPost } from "@/components/atlas/types";

const bricolage = Bricolage_Grotesque({
  weight: ["200", "400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Design preview: Atlas homepage",
  robots: { index: false, follow: false },
};

export default async function AtlasHomePreviewPage() {
  const data = await sanityFetch<HomepageAtlasData | null>({ query: homepageAtlasQuery, revalidate: 60 });
  const count = data?.blog?.postCount ?? 3;
  const posts = await sanityFetch<AtlasBlogPost[]>({
    query: latestBlogPostsQuery,
    params: { count },
    revalidate: 60,
  });

  return (
    <div className={bricolage.variable}>
      <AtlasHomeClient data={data} posts={posts ?? []} />
    </div>
  );
}
