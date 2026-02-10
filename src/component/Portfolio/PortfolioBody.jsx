import React, { useState } from "react";
import x from "../../assets/images/poert1.png";
import y from "../../assets/images/port2.png";
import z from "../../assets/images/port3.png";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function PortfolioBody() {
  const [activeImg, setActiveImg] = useState(null);

  return (
    <div className="container py-5">
      <div className="row g-4">

        {[x, y, z,x,y,z].map((img, index) => (
          <div className="col-md-4" key={index}>
            <div
              className="img-box"
              onClick={() => setActiveImg(img)}
            >
              <img src={img} className="w-100" alt="portfolio" />
              <div className="overlay">
                <i className="bi bi-plus-lg"></i>
              </div>
            </div>
          </div>
        ))}

      </div>

     
      {activeImg && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
          onClick={() => setActiveImg(null)}
        >
          <img src={activeImg} className="w-50" alt="active" />
        </div>
      )}
    </div>
  );
}
