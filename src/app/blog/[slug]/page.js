import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import Loading from "@/lib/loading";

async function BlogPostContent({ params }) {
  await connection();

  const { slug } = await params;
  const draft = await draftMode();
  const storyblokApi = getStoryblokApi();

  const { data } = await storyblokApi.get(
    `cdn/stories/blog/${slug}`,
    {
      version: draft.isEnabled
        ? "draft"
        : "published",
    },
  );

  if (!data?.story) {
    notFound();
  }

  return <StoryblokStory story={data.story} />;
}

export default function BlogPostPage({ params }) {
  return (
    <main className="page">
      <Suspense fallback={<Loading />}>
        <BlogPostContent params={params} />
      </Suspense>
    </main>
  );
}
