import { storyblokEditable } from "@storyblok/react";

const BlokLayoutOne = ({ blok }) => {
  return (
    <div
      className="blok-one-div"
      {...storyblokEditable(blok)}
    >
      <div className="blok-one-text-div">
        <h2>{blok.headline}</h2>
        <p>{blok.text}</p>
      </div>
      <div className="blok-one-image">
        {" "}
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
      </div>
    </div>
  );
};

export default BlokLayoutOne;
