import Link from "next/link";
import { storyblokEditable } from "@storyblok/react";

const BlogPost = ({ blok }) => {
  const post = blok?.post?.content
    ? blok.post
    : blok?.post?.[0];

  if (!post?.content) {
    return null;
  }

  const content = post.content;

  return (
    <Link
      href={`/${post.full_slug}`}
      className="blog-post-card-link"
    >
      <article
        {...storyblokEditable(blok)}
        className="blog-post-card-div"
      >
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
          <h3 className="blog-post-headline">
            {content.headline}
          </h3>
          <p className="blog-post-description">
            {content.description}
          </p>
        </div>

        <div className="blog-post-btn-div">
          read more
        </div>
      </article>
    </Link>
  );
};

export default BlogPost;
