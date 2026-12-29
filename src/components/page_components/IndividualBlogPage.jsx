import { storyblokEditable } from "@storyblok/react/rsc";

export default function IndividualBlogPage({
  blok,
}) {
  return (
    <main
      className="page"
      {...storyblokEditable(blok)}
    >
      <section>
        <article className="individual-blog-wrapper">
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

          {/* Når I tilføjer et Richtext-felt til brødteksten senere, skal det renderes her */}
        </article>
      </section>
    </main>
  );
}
