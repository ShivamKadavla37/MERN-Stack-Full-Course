/**
 * HotstarShow Component
 * - Renders a list of shows from an array using `.map()` and dynamic `<Link>` paths (`/watch/:name`).
 */
import React from "react";
import { Link } from "react-router-dom";
import { MyButton } from "../MyButton";

export const HotstarShow = () => {
  const showList = [
    { id: 1, name: "Money Heist" },
    { id: 2, name: "Breaking Bad" },
    { id: 3, name: "Game Of Thrones" },
    { id: 4, name: "Narcos" },
  ];

  var Show = "Shows"

   const displyShow= ()=>{
    alert("display show")
  }


  return (
    <div className="container my-4 text-center" style={{ maxWidth: "600px" }}>
      <h1 className="mb-4 fw-bold">SHOW LIST</h1>
      <ul className="list-group shadow-sm mb-4">
        {showList.map((show) => {
          return (
            <li key={show.id} className="list-group-item list-group-item-action">
              <Link className="text-decoration-none fw-semibold d-block" to={`/watch/${show.name}`}>{show.name}</Link>
            </li>
          );
        })}
      </ul>

      <MyButton funName = {displyShow} title ="Shows"></MyButton>
    </div>
  );
};