import React from "react";
import { useNavigate } from "react-router-dom";


const Successpage = () => {
const navigate = useNavigate();

  return (
    <>
      
      
      <div className="w-full h-screen flex justify-center items-center relative">
        <button className="w-[10%] bg-green-500 text-[18px] text-white p-3 rounded-md absolute top-5 left-5 cursor-pointer"
        onClick={()=>navigate("/")}>🍕Order More</button>
        <div className="text-green-500 text-[60px] font-extrabold">
          <span className="text-[70px]">🥳</span> Order Placed
        </div>
      </div>
    </>
  );
};

export default Successpage;
