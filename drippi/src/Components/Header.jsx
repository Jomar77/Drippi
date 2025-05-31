import React from "react";

async function handleWaterNow() {
  
    await fetch("http://localhost:5228/api/Sensor/water-now", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify("water-now"),
    });
    alert("Watering started!");

}

function Header() {
  return (
    <>
      <header className="bg-gray-800 p-4 flex justify-between items-center">
        <h1 className="flex-1 text-white text-2xl">Drippi</h1>
        <div className=" flex flex-none content-between  gap-4">
          <input
            type="checkbox"
            value="light"
            className="toggle theme-controller "
          />
          <button
            className="btn btn-ghost text-white"
            onClick={handleWaterNow}
          >
            Water Now
          </button>
        </div>
      </header>
    </>
  );
}

export default Header;
