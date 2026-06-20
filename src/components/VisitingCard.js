import React from "react";
import "./VisitingCard.css";

function VisitingCard() {
  return (
    <div className="card">
      <div className="left-section">
        <div className="logo">
          <span className="red-">P</span>
          <span className="white-">A</span>
        </div>

        <h1>
          <span className="red">Prince</span>
          <br />
           
          <span className="white">Ahlawat</span>
        </h1>

        <div className="line"></div>

        <p>React Developer</p>
      </div>

      <div className="divider"></div>

      <div className="right-section">
        <div className="info"> 7206171633</div>
        <div className="info"> princeahlawat333@gmail.com</div>
        <div className="info"> Rohtak</div>
      </div>
    </div>
  );
}

export default VisitingCard;