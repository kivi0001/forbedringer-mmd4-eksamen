import Link from "next/link";
import { storyblokEditable } from "@storyblok/react";

const BlogPost = ({ story }) => {
  const content = story?.content;
  if (!content) return null;

  return (
    <Link
      href={`/${story.full_slug}`}
      className="blog-post-card-link"
      {...storyblokEditable(content)}
    >
      <article className="blog-post-card-div">
        <div className="blog-post-image-div">
          {content.image?.filename && (
            <img
              src={content.image.filename}
              alt={
                content.image.alt ||
                content.headline ||
                ""
              }
              className="blog-post-card-image"
            />
          )}
        </div>

        <div className="blog-post-text-div">
          <p className="blog-post-date">
            {content.date}
          </p>
          <p className="blog-post-headline">
            {content.headline}
          </p>
          <p className="blog-post-description">
            {content.description}
          </p>
          <div className="blog-post-author-div">
            <p className="blog-post-author-introduction">
              Written by:{" "}
              <span className="blog-post-author-name">
                {content.author}
              </span>
            </p>
          </div>
        </div>

        <div className="blog-post-btn-div yellow-btn">
          Dive in
        </div>
      </article>
    </Link>
  );
};

export default BlogPost;
