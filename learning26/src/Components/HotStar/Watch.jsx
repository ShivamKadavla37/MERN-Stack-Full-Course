/**
 * Watch Component
 * - Extracts the `:name` URL parameter via `useParams()` to display the selected movie or show.
 */
import React from 'react'
import { useParams } from 'react-router-dom'

export const Watch = () => {
  //<Route path='/watch/:name' element ={<Watch/>}></Route>
  const name = useParams().name
  //<Route path='/watch/:id' element ={<Watch/>}></Route>
  //const name = useParams().id

  return (
    <div className="container my-5 text-center">
      <div className="card shadow-sm p-5 border-0 bg-dark text-white">
        <h1 className="fw-bold">Watching.. {name}</h1>
      </div>
    </div>
  )
}