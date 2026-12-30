import { storyblokEditable } from "@storyblok/react/rsc";
import Link from "next/link";
import { StoryblokRichText } from "@storyblok/react";
import { StoryblokServerComponent } from "@storyblok/react/rsc";
import BlogReactions from "./BlogReactions";

export default function IndividualBlogPage({
  blok,
}) {
  const customResolvers = {
    image: (node) => {
      const { src, alt, title } =
        node.attrs || {};
      if (!src) return null;
      return (
        <figure className="richtext-img-wrapper">
          <img
            src={src}
            alt={alt || ""}
            className="richtext-inline-img"
          ></img>{" "}
          {title && (
            <figcaption className="richtext-img-caption">
              {title}
            </figcaption>
          )}
        </figure>
      );
    },
    blok: (node) => {
      const { body } = node.attrs || {};
      if (!Array.isArray(body)) return null;

      return body.map((nestedBlok) => (
        <StoryblokServerComponent
          blok={nestedBlok}
          key={nestedBlok._uid}
        ></StoryblokServerComponent>
      ));
    },
  };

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
          <section className="individual-blog-header-section">
            <h1 className="individual-blog-headline">
              {blok.headline}
            </h1>
            <div className="individual-blog-date-and-author-div">
              <div className="individual-blog-date-div">
                <p className="individual-blog-date">
                  Posted on:
                  <span className="individual-blog-post-author-name">
                    {blok.date}
                  </span>
                </p>
              </div>
              <div className="individual-blog-post-author-div">
                <p className="individual-blog-post-author-introduction">
                  Written by:
                  <span className="individual-blog-post-author-name">
                    {blok.author}
                  </span>
                </p>
              </div>
            </div>
            <div className="individual-blog-post-img-and-description-div">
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
              <p className="individual-blog-description">
                {blok.description}
              </p>
            </div>
          </section>
          <section className="individual-blog-blok-one"></section>
          <section>
            {blok.article_content && (
              <div className="individual-blog-richtext">
                <StoryblokRichText
                  doc={blok.article_content}
                  resolvers={customResolvers}
                />
              </div>
            )}
          </section>
          <section className="individual-blog-post-reactions">
            <BlogReactions
              options={blok.options}
              postId={blok._uid}
            />
          </section>
        </article>
      </section>
      <section></section>
    </main>
  );
}
