/**
 * HotstarHome Component
 * - Home page (`/home`) for the Hotstar routing module.
 */
import React from 'react'
import { MyButton } from '../MyButton'

export const HotstarHome = () => {
  var buttonTitle = "MyHome"

   const nowayHome =()=>{
    alert("no way home")
  }

  return (
    <div className="container my-5 text-center">
      <div className="card shadow-sm p-5 border-0 bg-light">
        <h1 className="fw-bold mb-3">HotstarHome</h1>
        <div>
          <MyButton funName = {nowayHome} title ={buttonTitle}></MyButton>
        </div>
      </div>
    </div>
  )
}
