"use client";

import { storyblokEditable } from "@storyblok/react";

const Disclaimer = ({ blok }) => {
  return (
    <div
      className="disclaimer-box"
      {...storyblokEditable(blok)}
    >
      <p>
        <strong>DISCLAIMER: </strong>
        {blok.disclaimer_text}
      </p>
    </div>
  );
};

export default Disclaimer;
