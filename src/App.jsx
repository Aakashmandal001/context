import React, { useState } from "react";
import Home from "./compotent/Home";
import User from "./compotent/User";
import About from "./compotent/About";
import { Link, Routes, Route } from "react-router-dom";
import Userdetile from "./compotent/Userdetile";
function App() {
  return (
    <>
  <nav className="bg-gray-900 text-white px-6 py-4 flex justify-center gap-10 items-center shadow-md">
    <Link to="/">Home</Link>
    <Link to="/User">User</Link>
    <Link to="/About">About</Link>
  </nav>
  <Routes>
    <Route path="/" element={<Home/>} />
     <Route path="/User" element={<User/>} />
      <Route path="/User/:id" element={<Userdetile/>} />

      <Route pth="/About" element={<About/>} />
  </Routes>
  </>
  );
}

export default App;
