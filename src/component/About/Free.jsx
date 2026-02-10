import React from 'react'

export default function Free() {
  return (
    <>
       <div className="custom-green container-fluid mt-0 p-1">
        <div className="container p-5 w-75 d-flex align-items-center flex-wrap">
         
          <h1 className="text-light Body-font w-100">about component</h1>

          <div className="d-flex align-items-center justify-content-center gap-3 m-auto">
            <hr
              className="opacity-100 border-light border-4"
              style={{ width: "60px" }}
            />
            <i className="bi bi-star-fill text-light fs-5"></i>
            <hr
              className="opacity-100 border-light border-4"
              style={{ width: "60px" }}
            />
          </div>

        
          <div className="row w-100 mt-4 text-light">
            <div className="col-sm-6 mb-3 mb-sm-0 text-start">
          
              <p>
               Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
              </p>
            </div>

            <div className="col-sm-6 text-start">
             
              <p>
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
