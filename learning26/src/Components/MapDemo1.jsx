/**
 * MapDemo1 Component
 * - Demonstrates rendering a simple array of strings using `.map()` in JSX.
 */
import React from 'react'

export const MapDemo1 = () => {

    var names = ["John", "Mary", "Peter", "Sally"];

  return (
      <div>
          <h1>MapDemo 1</h1>

          {
              names.map((name) => {
                  return <h4>{name}</h4>
              })
          }
    </div>
  )
}
