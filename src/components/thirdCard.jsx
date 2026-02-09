import React from "react";
import Button from "./button";

const ThirdCard = ({img, style, name}) => {
  return (
    <div style={{backgroundColor: `${style}`}} className="firstCard">
      <img src={img} alt="" />
      <h3>{name}</h3>
      <h5>
        Describe your contribution <br />
        to tech industry
      </h5>
      <Button text="Fill form" />
    </div>
  );
};

export default ThirdCard;
