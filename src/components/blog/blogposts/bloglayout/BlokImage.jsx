import { storyblokEditable } from "@storyblok/react";

const BlokImage = ({ blok }) => {
  return (
    <div
      className="blok-img-div"
      {...storyblokEditable(blok)}
    >
      {blok.image?.filename && (
        <img
          src={blok.image.filename}
          alt={blok.image.alt || ""}
          className="blok-image-img"
        />
      )}
      <p className="blok-img-description">
        {blok.image_description}
      </p>
    </div>
  );
};

export default BlokImage;
