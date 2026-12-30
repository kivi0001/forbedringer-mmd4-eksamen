import { storyblokEditable } from "@storyblok/react";

const Quote = ({ blok }) => {
  return (
    <div
      className="quote-box"
      {...storyblokEditable(blok)}
    >
      <p className="quote-text">
        {blok.quote_text}
      </p>
      <p className="quote-source">
        {blok.quote_source}
      </p>
    </div>
  );
};

export default Quote;
