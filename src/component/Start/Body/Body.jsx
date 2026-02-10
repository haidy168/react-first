import React from 'react'
import x from "../../../assets/images/avataaars.svg"
export default function Body() {
  return (
    <>
<div className='custom-green'>
     <div className=" container p-5 w-50" >
  <img src={x} className="card-img-top w-50" alt="avataaars" />
  <div className="card-body">
    <h1 className="card-title text-light Body-font">start Framework</h1>
   <div class="d-flex m-auto align-items-center justify-content-center gap-3 w-50">
  
  <hr class="flex-grow-1 opacity-100 border-light border-4"/>

   <i className="bi bi-star-fill text-light"></i>

 <hr class="flex-grow-1 opacity-100 border-light border-4"/>


</div>
   <p className='d-flex justify-content-center fs-6 text-light pt-2'>
    Graphic Artist - Web Designer - Illustrator
   </p>
  </div>
</div>
</div>

    </>
  )
}
