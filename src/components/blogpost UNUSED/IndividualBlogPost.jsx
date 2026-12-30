import { storyblokEditable } from "@storyblok/react";

export default function IndividualBlogPost({
  blok,
}) {
  return (
    <article
      {...storyblokEditable(blok)}
      className="individual-blog-post"
    >
      <h1>{blok.title}</h1>
      {/* her kommer senere richtext-indhold osv. */}
    </article>
  );
}
