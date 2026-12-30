"use client";

import { StoryblokRichText } from "@storyblok/react";
import Disclaimer from "./Disclaimer";

export default function BlogRichText({ doc }) {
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
          />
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

      return body.map((nestedBlok) => {
        if (
          nestedBlok.component ===
          "disclaimer_box"
        ) {
          return (
            <Disclaimer
              blok={nestedBlok}
              key={nestedBlok._uid}
            />
          );
        }
        return null;
      });
    },
  };

  return (
    <StoryblokRichText
      doc={doc}
      resolvers={customResolvers}
    />
  );
}
