import { useState } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
// import Navbar from "./components/Navbar"
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Cars from "./pages/Cars";
import TestPage from "./pages/TestPage";

function App() {
  return (
    <>
      <TestPage />
      {/* <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Cars" element={<Cars />} />
          <Route path="/Services" element={<Services />} />
        </Routes>
      </BrowserRouter> */}
    </>
  );
}

export default App;
