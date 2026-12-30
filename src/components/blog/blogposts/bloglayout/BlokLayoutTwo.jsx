import { storyblokEditable } from "@storyblok/react";

const BlokLayoutTwo = ({ blok }) => {
  return (
    <div
      className="blok-two-div"
      {...storyblokEditable(blok)}
    >
      <div className="blok-two-image">
        {" "}
        {blok.image?.filename && (
          <img
            src={blok.image.filename}
            alt={
              blok.image.alt ||
              blok.headline ||
              ""
            }
            className="blok-two-image"
          />
        )}
      </div>
      <div className="blok-two-text-div">
        <h2>{blok.headline}</h2>
        <p>{blok.text}</p>
      </div>
    </div>
  );
};

export default BlokLayoutTwo;
