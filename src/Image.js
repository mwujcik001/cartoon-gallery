import React from "react";

function Image(props) {
  return (
    <img
      src={props.source}
      width={props.width}
      height={props.height}
      alt="Scooby Doo Cartoon"
      style={{ objectFit: "cover", margin: "50px" }}
    />
  );
}

export default Image;
