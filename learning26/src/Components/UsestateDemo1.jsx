/**
 * UsestateDemo1 Component
 * - Compares a plain local variable (`count`) vs a React `useState` variable (`score`).
 * - Shows why updating a normal variable does not trigger a UI re-render, while `setScore` does.
 */
import React, { useState } from 'react'

export const UsestateDemo1 = () => {

    var count = 0;
    const[score,setScore] =useState(0)
    //score ---> satte variable..
    //setScore -> function -->it will use for updating value of score variable.
    //0 -->intial value

    const increseCount = ()=>{
        // console.log(x)
        count++;
        console.log("count = ",count)

    }

    const increseScore = ()=>{
        //score++;
        setScore(score+1)
    }


  return (
    <div className="container my-5 text-center" style={{ maxWidth: "450px" }}>
      <div className="card shadow-sm p-4">
        <h2 className="fw-bold mb-3">USE STATE DEMO 1</h2>
        <h4 className="mb-2">Count = {count}</h4>
        <h4 className="mb-4 text-success">Score = {score}</h4>
        <div className="d-flex justify-content-center gap-2">
          <button className="btn btn-secondary" onClick={increseCount}>CLICK</button>
          <button className="btn btn-primary" onClick={increseScore}>SCORE</button>
        </div>
        {/* <button onClick={()=>{increseCount(10)}}>CLICK 2</button> */}
      </div>
    </div>
  )
}