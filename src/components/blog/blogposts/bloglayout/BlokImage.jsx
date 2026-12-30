import { storyblokEditable } from "@storyblok/react";

const BlokImage = ({ blok }) => {
  return (
    <div
      className="blok-image-div"
      {...storyblokEditable(blok)}
    >
      {" "}
      {blok.image?.filename && (
        <img
          src={blok.image.filename}
          alt={blok.image.alt || ""}
          className="blok-image-img"
        />
      )}
    </div>
  );
};

export default BlokImage;
