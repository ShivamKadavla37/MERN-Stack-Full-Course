/**
 * MapDemo2 Component
 * - Demonstrates iterating over an array of objects with `.map()` and using a unique `key` prop.
 */
import React from 'react'

export const MapDemo2 = () => {

    var user = [
        { id : 1, name: "John", age: 25 },
        { id : 2, name: "Mary", age: 30 },
        { id : 3, name: "Peter", age: 35 },
    ]

 return (
   <div>
     <h1>MapDemo 2</h1>

     {user.map((u) => {
       return (
         <div key={u.id}>
           {u.id} - {u.name} - {u.age}
         </div>
       );
     })}
   </div>
 );
}
