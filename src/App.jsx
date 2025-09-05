import React from 'react'
import Home from './pages/Home'
import { ToastContainer } from "react-toastify"
import { Routes, Route } from "react-router-dom";
import Successpage from './pages/Successpage';

const App = () => {
  return (
    <div>
      {/* <Home/> */}
      <ToastContainer/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/success" element={<Successpage />} />
      </Routes>

    </div>
  )
}

export default App
