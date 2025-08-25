import React from "react";
// import coupleImage from "../assets/couples.png"; // 👈 Import image


export default function Header() {
  return (
    <div className="text-center mb-6 w-2xs h-auto">
      {/* Couple Image with fixed size */}
{/* <img
        src={coupleImage}
        alt="Couple Love"     
       className="mx-auto w-[100px] md:w-[150px] lg:w-[200px] h-auto rounded-2xl shadow-lg mb-6"
  /> */}
        {/* // 🔹 w-[180px] = width fix kiya
        // 🔹 h-auto = height automatically adjust */}
    

  <h1 className="text-4xl font-bold text-pink-600">💖 Love Calculator 💖</h1>
      {/* <p className="text-gray-700 mt-2">
        Discover your anime-style love compatibility! ✨
      </p> */}
    </div>
  );
}
