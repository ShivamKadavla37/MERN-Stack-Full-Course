# MERN Stack Full Course — Learning & Practice (2026)

A structured collection of React & MERN stack practice modules built while learning modern frontend fundamentals, component architecture, state management, and client-side routing.

## Tech Stack

- **React 19** (Functional Components, JSX, Props, `useState`)
- **React Router DOM v7** (`BrowserRouter`, `Routes`, `Route`, `Link`, `useParams`)
- **Bootstrap 5** (Responsive Navbar & Table styling)
- **Vite** (Development server & production bundler)

## Project Structure

```text
MERN_2026_SHIVAM/
└── learning26/
    ├── index.html
    ├── package.json
    └── src/
        ├── App.jsx                         # Root router configuration
        ├── main.jsx                        # App entry point with BrowserRouter
        ├── assets/css/                     # Component stylesheets
        └── Components/
            ├── Navbar.jsx                  # Bootstrap dark navigation bar
            ├── Header.jsx / Content.jsx / Footer.jsx  # JSX & layout basics
            ├── MapDemo1.jsx - MapDemo3.jsx # Array rendering with .map() & tables
            ├── MyButton.jsx / MyTable.jsx  # Reusable props-driven components
            ├── Table1.jsx / Table2.jsx     # Component reuse examples
            ├── UsestateDemo1.jsx           # Normal variable vs useState comparison
            ├── UsestateDemo2.jsx           # Boolean state toggle & conditional UI
            ├── Employee.jsx / EmployeeList.jsx # Parent-child props & state lifting
            ├── Teams.jsx / TeamDetails.jsx # IPL teams list & dynamic :id details
            ├── Error404.jsx                # Wildcard 404 fallback page
            └── HotStar/                    # Routing practice module
                ├── HotstarDashboard.jsx
                ├── HotstarHome.jsx
                ├── HotstarMovies.jsx
                ├── HotstarShow.jsx
                └── Watch.jsx
```

## Key Concepts Covered

- **JSX & Conditional Rendering:** Expressions, object properties, and ternary operators (`Content.jsx`, `UsestateDemo2.jsx`).
- **List Rendering:** Iterating over arrays and objects with `.map()` and `key` props (`MapDemo1.jsx`–`MapDemo3.jsx`, `Teams.jsx`).
- **Props & Reusability:** Passing data, callbacks, and state setters from parent to child components (`MyButton.jsx`, `MyTable.jsx`, `Employee.jsx` -> `EmployeeList.jsx`).
- **State Management (`useState`):** Understanding why React state triggers re-renders while plain variables do not (`UsestateDemo1.jsx`, `UsestateDemo2.jsx`).
- **Client-Side Routing:** Static routes, dynamic URL parameters (`:name`, `:id`) with `useParams()`, `<Link>` navigation, and `/*` 404 handling (`App.jsx`, `Watch.jsx`, `TeamDetails.jsx`).

## Running Locally

```bash
cd learning26
npm install
npm run dev
```
