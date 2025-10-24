import React from "react";
import rockImage from "./assets/rock.png";
import handImage from "./assets/hand.png";
import scissorsImage from "./assets/scissors.png";
import GameElement from "./components/GameElement";
const App = () => {
  return (
    <div className="bg-[#2a2d32] h-screen w-screen flex flex-col items-center gap-15">
      <h1 className="text-[#b9fb54] font-bold text-5xl mt-10">
        ROCK PAPER SCISSORS
      </h1>
      <div className="flex flex-row gap-10">
        <p className="text-[#6ff4fd] text-4xl font-bold ">Player: 0</p>
        <p className="text-[#6ff4fd] text-5xl font-bold ">VS</p>
        <p className="text-[#6ff4fd] text-4xl font-bold ">CPU: 0</p>
      </div>
      <div className="flex flex-row gap-15">
        <GameElement image={rockImage} title={"ROCK"} />
        <GameElement image={handImage} title={"PAPER"} />
        <GameElement image={scissorsImage} title={"SCISSORS"} />
      </div>
    </div>
  );
};

export default App;
