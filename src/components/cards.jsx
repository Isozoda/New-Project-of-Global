import React from "react";

const Cards = ({img, p}) => {
  return (
    <div className="card">
      <img src={img} alt="" />
      <p>{p}</p>
    </div>
  );
};

export default Cards;
