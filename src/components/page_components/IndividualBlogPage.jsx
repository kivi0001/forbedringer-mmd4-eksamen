import { storyblokEditable } from "@storyblok/react/rsc";
import Link from "next/link";
import BlogRichText from "@/components/blog/blogposts/bloglayout/BlogRichText";
import BlogReactions from "./BlogReactions";

export default function IndividualBlogPage({
  blok,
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

          <section>
            {blok.article_content && (
              <div className="individual-blog-richtext">
                <BlogRichText
                  doc={blok.article_content}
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
    </main>
  );
}
