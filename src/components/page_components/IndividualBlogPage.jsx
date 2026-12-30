import { storyblokEditable } from "@storyblok/react/rsc";
import Link from "next/link";
import { StoryblokRichText } from "@storyblok/react";

export default function IndividualBlogPage({
  blok,
  article,
}) {
  return (
    <main
      className="page"
      {...storyblokEditable(blok)}
    >
      <section>
        <Link
          href={"/blog"}
          className="yellow-btn individual-blog-back-btn"
        >
          Go back to the blog
        </Link>
      </section>
      <section className="individual-blog-wrapper">
        <article className="individual-blog-article">
          {blok.image?.filename && (
            <img
              src={blok.image.filename}
              alt={
                blok.image.alt ||
                blok.headline ||
                ""
              }
              className="individual-blog-hero-image"
            />
          )}

          <p className="individual-blog-date">
            {blok.date}
          </p>
          <h1 className="individual-blog-headline">
            {blok.headline}
          </h1>
          <p className="individual-blog-description">
            {blok.description}
          </p>

          {blok.article_content && (
            <div className="individual-blog-richtext">
              <StoryblokRichText
                doc={blok.article_content}
              ></StoryblokRichText>
            </div>
          )}
        </article>
      </section>
      <section></section>
    </main>
  );
}
