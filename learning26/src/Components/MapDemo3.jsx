/**
 * MapDemo3 Component
 * - Demonstrates rendering an array of objects inside a Bootstrap dark table (`table table-dark`).
 */
import React from 'react'

export const MapDemo3 = () => {

    var user = [
        { id: 1, name: "Shivam", age: 25, email: "shivam@gmail.com" },
        { id: 2, name: "Satyam", age: 30, email: "satyam@gmail.com" },
        { id: 3, name: "Sundaram", age: 35, email: "sundaram@gmail.com"}
    ]

  return (
      <div>
          <h1>MapDemo 3</h1>

          <table className="table table-dark">
              <thead>
                  <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Age</th>
                      <th>Email</th>
                  </tr>
              </thead>
              <tbody>
                  {
                      user.map((u) => {
                          return <tr>
                              <td>{u.id}</td>
                              <td>{u.name}</td>
                              <td>{u.age}</td>
                              <td>{u.email}</td>
                          </tr>
                      })
                  }
              </tbody>
          </table>
    </div>
  )
}
