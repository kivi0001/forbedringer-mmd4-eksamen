import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";

export default async function BlogPostPage({
  params,
}) {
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
