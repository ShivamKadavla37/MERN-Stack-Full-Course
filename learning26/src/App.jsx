// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "./assets/vite.svg";
// import heroImg from './assets/hero.png'
//import "./App.css";

/**
 * App Component (Root)
 * - Sets up client-side routing using `react-router-dom` (<Routes> and <Route>).
 * - Renders the persistent <Navbar /> across all pages.
 * - Includes dynamic routes (e.g., `/watch/:name`, `/teamdetail/:id`) and a wildcard `/*` 404 fallback.
 */
import { Route, Routes } from "react-router-dom";
import { Content } from "./Components/Content";
import { Footer } from "./Components/Footer";
import { Header } from "./Components/Header";
import { HotstarHome } from "./Components/HotStar/HotstarHome";
import { MapDemo1 } from "./Components/MapDemo1";
import { MapDemo2 } from "./Components/MapDemo2";
import { MapDemo3 } from "./Components/MapDemo3";
import { HotstarMovies } from "./Components/HotStar/HotstarMovies";
import { HotstarDashboard } from "./Components/HotStar/HotstarDashboard";
import { Watch } from "./Components/HotStar/Watch";
import { Error404 } from "./Components/Error404";
import { Navbar } from "./Components/Navbar";
import { HotstarShow } from "./Components/HotStar/HotstarShow";
import { TeamDetails } from "./Components/TeamDetails";
import { Teams } from "./Components/Teams";
import { UsestateDemo1 } from "./Components/UsestateDemo1";
import { UsestateDemo2 } from "./Components/UsestateDemo2";
import { Employee } from "./Components/Employee";
import { Table1 } from "./Components/Table1";
import { Table2 } from "./Components/Table2";

function App() {

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HotstarDashboard/>}></Route>
        <Route path="/home" element={<HotstarHome />}></Route>
        <Route path="/movies" element={<HotstarMovies />}></Route>
        <Route path="/watch/:name" element={<Watch />}></Route>
        <Route path="/show" element={<HotstarShow />}></Route>
        <Route path='/teamdetail/:id' element ={<TeamDetails/>}></Route>
        <Route path='/teams' element={<Teams />}></Route>
        <Route path="/usestatedemo1" element={<UsestateDemo1 />}></Route>
        <Route path="/usestatedemo2" element={<UsestateDemo2 />}></Route>
        <Route path="/employees" element={<Employee />}></Route>
        <Route path="/table1" element={<Table1 />}></Route>
        <Route path="/table2" element={<Table2 />}></Route>
        <Route path="/*" element={<Error404/>}></Route>
      </Routes>
      {/* <Header></Header>
      <Content></Content>
      <Footer></Footer>
      <MapDemo1></MapDemo1>
      <MapDemo2></MapDemo2>
      <MapDemo3></MapDemo3>
      <HotstarHome></HotstarHome> */}
    </div>
  );
}

export default App;
