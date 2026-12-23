/**
 * Content Component
 * - Demonstrates JSX basics: rendering variables, objects, and ternary conditional expressions.
 */
import React from 'react'

export const Content = () => {

    var year = 2026;
    var country = "India";
    let age = 20;
    var isActive = false;
    var paymentDone = true;
    var obj = {
      id: 1,
      name: "Shivam",
    };

  return (
    <div>
      <h1>Content</h1>
      <h1>Hello Shivam</h1>
      <h1>I am The Great Shivam</h1>
      <h1>Nice to meet you</h1>
      {year}
      <h1>Year : {year}</h1>
      <h1>Country : {country}</h1>
      <h1>Age : {age}</h1>
      <h1>Id : {obj.id}</h1>
      <h1>Name : {obj.name}</h1>
      <h1>Is Active : {isActive ? "Yes" : "No"}</h1>
      <h1>Payment Done : {paymentDone ? "Yes" : "No"} </h1>
      <p>
        Hi, all i am shivam. Here i come for chnaging a world give a new
        direction.
      </p>
    </div>
  );
}
