import React from 'react'
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Call() {
  return (
    <>
      <div className="container-fluid call-color">
  <div className="container py-5 px-5">
    <div className="row text-white">

      <div className="col-md-4 text-center">
        <h2 className="fs-4">LOCATION</h2>
        <p>2215 John Daniel Drive</p>
        <p>Clark, MO 65243</p>
      </div>

      <div className="col-md-4 text-center">
        <h2 className="fs-4">AROUND THE WEB</h2>
        <div className="d-flex gap-3 fs-4 justify-content-center">
          <i className="bi bi-facebook"></i>
          <i className="bi bi-twitter"></i>
          <i className="bi bi-linkedin"></i>
          <i className="bi bi-google"></i>
        </div>
      </div>

      <div className="col-md-4 text-center">
        <h2 className="fs-4">ABOUT FREELANCER</h2>
        <p>
          Freelance is a free to use, licensed Bootstrap theme created by Route
        </p>
      </div>

    </div>
  </div>
</div>

    </>
  )
}
