"use client";
import { storyblokEditable } from "@storyblok/react";
import BlogPost from "./BlogPost";
import { useState } from "react";

const BlogPostSection = ({ blok }) => {
  /* AI HAR HJULPET MED DETTE  */
  /* Reference: Microsoft, 2026. Copilot (baseret på GPT-6 Luna) [Lokaliseret 09/12/2026] */
  const [visibleCount, setVisibleCount] =
    useState(8);
  const posts = Array.isArray(blok.blog_post)
    ? blok.blog_post.filter(
        (story) =>
          story &&
          typeof story === "object" &&
          story.content,
      )
    : [];
  const visiblePosts = posts.slice(
    0,
    visibleCount,
  );
  /**************/

  return (
    <section
      {...storyblokEditable(blok)}
      className="blog-post-section"
    >
      <div className="blog-post-wrapper">
        <h2 className="blog-post-title">
          {blok.title}
        </h2>
        <div className="blog-post-container">
          {visiblePosts.map((story) => (
            <BlogPost
              key={story.uuid}
              story={story}
            />
          ))}
        </div>

        <div className="all-blog-posts-more-btn">
          {visibleCount < posts.length && (
            <button
              className="purple-btn all-blog-posts-button"
              onClick={() =>
                setVisibleCount(
                  (count) => count + 8,
                )
              }
            >
              View more posts
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogPostSection;
