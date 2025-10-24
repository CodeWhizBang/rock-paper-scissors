import React from "react";
import rockImage from "./assets/rock.png";
const App = () => {
  return (
    <div className="bg-[#2a2d32] h-screen w-screen flex flex-col items-center">
      <h1 className="text-[#b9fb54] font-bold text-5xl m-10">
        ROCK PAPER SCISSORS
      </h1>
      <div className="flex flex-row">
        <p className="text-[#6ff4fd] text-4xl font-bold p-5">Player: 0</p>
        <p className="text-[#6ff4fd] text-5xl font-bold p-5">VS</p>
        <p className="text-[#6ff4fd] text-4xl font-bold p-5">CPU: 0</p>
      </div>
      <div className="flex flex-row">
        <div className="flex flex-col items-center gap-2">
          <div className="border-6 border-[#6ff4fd] p-2 rounded-full  hover:bg-[#363940]">
            <img
              className="w-30 border-3 border-[#6ff4fd] p-5 rounded-full"
              src={rockImage}
              alt="Rock Image"
            />
          </div>
          <p className="text-white text-2xl font-bold">ROCK</p>
        </div>
      </div>
    </div>
  );
};

export default App;
