// import React from 'react'
import React, { useState } from 'react';
export default function ContactBody() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <>
       <div className="container mt-5 mb-5">
        <h1 className="text-center mb-4">Contact Us</h1>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <form>

              
             <div className="mb-3 position-relative">
            
              {name && (
                <label
                  htmlFor="nameInput" 
                  style={{
                    position: "absolute",
                    top: "-10px",
                    left: "5px",
                    fontSize: "12px",
                    color: "#12c8b3",
                  }}
                >
                  Username :
                </label>
              )}

              <input
                type="text"
                id="nameInput"
                className="form-control border-0 border-bottom shadow-none"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            
              <div className="form-floating mb-3">
                {age&& (
                <label
                  htmlFor="ageInput" 
                  style={{
                    position: "absolute",
                    top: "-10px",
                    left: "5px",
                    fontSize: "12px",
                    color: "#12c8b3",
                  }}
                >
                  userAge :
                </label>
              )

                }
                <input
                  value={age}
                  className="form-control border-0 border-bottom shadow-none "
                  placeholder="Age"
                  onChange={(e) => setAge(e.target.value)}
                />
                
              </div>

              
              <div className="mb-3 position-relative">
                {email&&
                (
                <label
                  htmlFor="emailInput" 
                  style={{
                    position: "absolute",
                    top: "-10px",
                    left: "5px",
                    fontSize: "12px",
                    color: "#12c8b3",
                  }}
                >
                  userEmail :
                </label>
              )
                }
                <input 
                value={email}
                  type="email"
                  className="form-control border-0 border-bottom shadow-none"
                  placeholder="Email"
                  onChange={(e)=> setEmail(e.target.value)}
                />
              </div>

          
              <div className="mb-3  position-relative">
                {password&&(
                  <label    htmlFor="passwordInput" 
                  style={{
                    position: "absolute",
                    top: "-10px",
                    left: "5px",
                    fontSize: "12px",
                    color: "#12c8b3",
                  }}
                  >
                    userPassword

                  </label>
                )}
                <input
                value={password}
                  type="password"
                  className="form-control border-0 border-bottom shadow-none"
                  placeholder="Password"
                  onChange={(e)=>setPassword(e.target.value)}
                />
              </div>

              
              <button type="submit" className="btn btn-primary w-100 ">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
