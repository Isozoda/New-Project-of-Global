import React from "react";
import Button from "./button";

const Visacard = ({p1, p2, title}) => {
  return (
    <div className="visacardbox">
      <h1>{title}</h1>
      <div className="boxFlexVisa">
        <span className="numberspan">1</span>
        <p>
          Paid in 2 instalments — pre-payment when signing the <br />
          contract and post-payment after receiving the Endorsement.
        </p>
      </div>
      <div className="boxFlexVisa">
        <span className="numberspan">2</span>
        <p>
          Paid in 5 five equal instalments first of which is payable when
          signing the <br />
          contract, and the remaining four payments with an interval of one
          month.
        </p>
      </div>
      <p className="p">
        {p1}
      </p>
      <p className="p">{p2}</p>
      <Button text="Сhoose" />
    </div>
  );
};

export default Visacard;
