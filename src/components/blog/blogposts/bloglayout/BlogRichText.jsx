"use client";

import {
  storyblokInit,
  StoryblokRichText,
} from "@storyblok/react";
import Disclaimer from "./Disclaimer";
import Quote from "./Quote";
import BlokLayoutOne from "./BlokLayoutOne";

storyblokInit({
  components: {
    disclaimer_box: Disclaimer,
    quote_box: Quote,
    blok_one: BlokLayoutOne,
  },
});

export default function BlogRichText({ doc }) {
  if (!doc) return null;

  return <StoryblokRichText document={doc} />;
}
