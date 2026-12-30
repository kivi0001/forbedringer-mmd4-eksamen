"use client";

import {
  storyblokInit,
  StoryblokRichText,
} from "@storyblok/react";
import Disclaimer from "./Disclaimer";
import Quote from "./Quote";
import BlokLayoutOne from "./BlokLayoutOne";
import BlokLayoutTwo from "./BlokLayoutTwo";
import BlokImage from "./BlokImage";

storyblokInit({
  components: {
    disclaimer_box: Disclaimer,
    quote_box: Quote,
    blok_one: BlokLayoutOne,
    blok_two: BlokLayoutTwo,
    blok_image: BlokImage,
  },
});

export default function BlogRichText({ doc }) {
  if (!doc) return null;

  return <StoryblokRichText document={doc} />;
}
