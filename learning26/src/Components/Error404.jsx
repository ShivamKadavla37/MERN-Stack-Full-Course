/**
 * Error404 Component
 * - Fallback page rendered for unmatched routes (`path="/*"`).
 */
import React from 'react'
import { Link } from 'react-router-dom'
import "../assets/css/error404.css";


export const Error404 = () => {
  return (
      <div className="container my-5 text-center">
          <div className="card shadow-sm p-5 border-0">
              <h1 className="display-4 fw-bold text-danger">Error404</h1>
              <p className="lead text-muted">The page you are looking for does not exist.</p>
              <div>
                  <Link className="btn btn-primary mt-2" to="/">Go to Home</Link>
              </div>
          </div>
      </div>
  )
}
