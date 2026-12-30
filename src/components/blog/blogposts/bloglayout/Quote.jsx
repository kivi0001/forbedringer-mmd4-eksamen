import { storyblokEditable } from "@storyblok/react";

const Quote = ({ blok }) => {
  return (
    <div
      className="quote-box"
      {...storyblokEditable(blok)}
    >
      <p>{blok.quote_text}</p>
    </div>
  );
};

export default Quote;
