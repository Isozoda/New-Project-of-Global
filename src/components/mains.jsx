import React from "react";

const Mains = ({ style, title, p, img }) => {
  return (
    <div style={{flexDirection: `${style}`}} className="mains">
      <div className="leftBoxMain">
        <h2>{title}</h2>
        <p>{p}</p>
      </div>
      <img src={img} alt="" />
    </div>
  );
};

export default Mains;
