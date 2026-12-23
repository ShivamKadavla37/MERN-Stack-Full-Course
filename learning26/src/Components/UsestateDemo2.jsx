/**
 * UsestateDemo2 Component
 * - Demonstrates toggling boolean state (`loading`) with `useState` to conditionally render UI text and button labels.
 */
import React, { useState } from 'react'

export const UsestateDemo2 = () => {
    const[loading,setLoading] = useState(true)
    const stopLoader = ()=>{
        if(loading==true){
            setLoading(false)
        }
        else{
            setLoading(true)
        }
    }
  return (
    <div className="container my-5 text-center" style={{ maxWidth: "450px" }}>
      <div className="card shadow-sm p-4">
        <h2 className="fw-bold mb-3">UseStateDemo2</h2>
        <div className="mb-3">
          <button
            className={loading == false ? "btn btn-success" : "btn btn-danger"}
            onClick={stopLoader}
          >
            {loading == false ? "START" : "STOP"}
          </button>
        </div>
        <h3 className="text-primary">{loading == true ? "Loading..." : ""}</h3>
      </div>
    </div>
  )
}