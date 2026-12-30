"use client";

import {
  storyblokInit,
  StoryblokRichText,
} from "@storyblok/react";
import Disclaimer from "./Disclaimer";

storyblokInit({
  components: {
    disclaimer_box: Disclaimer,
  },
});

export default function BlogRichText({ doc }) {
  if (!doc) return null;

  return <StoryblokRichText document={doc} />;
}
