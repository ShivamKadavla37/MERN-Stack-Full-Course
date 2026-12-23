/**
 * HotstarMovies Component
 * - Displays a list of movies with `<Link>` elements navigating to `/watch/:name`.
 */
import React from "react";
import { Link } from "react-router-dom";
import { MyButton } from "../MyButton";

export const HotstarMovies = () => {
  var Movie = "Movies"

  return (
    <div className="container my-4 text-center" style={{ maxWidth: "600px" }}>
      <h1 className="mb-4 fw-bold">HotstarMovies - Movie List</h1>
      <ul className="list-group shadow-sm mb-4">
        <li className="list-group-item list-group-item-action">
          <Link className="text-decoration-none fw-semibold d-block" to="/watch/dhurandhar">Dhurandhar</Link>
        </li>
        <li className="list-group-item list-group-item-action">
          <Link className="text-decoration-none fw-semibold d-block" to="/watch/12th fail">12Th Fail</Link>
        </li>
        <li className="list-group-item list-group-item-action">
          <Link className="text-decoration-none fw-semibold d-block" to="/watch/ramayana">Ramayana</Link>
        </li>
      </ul>

      <MyButton class="btn btn-danger" title="Movies"></MyButton>
    </div>
  );
};