import React from "react";
import rockImage from "./assets/rock.png";
import handImage from "./assets/hand.png";
import scissorsImage from "./assets/scissors.png";
import GameElement from "./components/GameElement";
import Heading from "./components/Heading";
import Participants from "./components/Participants";
const App = () => {
  return (
    <div className="bg-[#2a2d32] h-screen w-screen flex flex-col items-center justify-center gap-15">
      <Heading />
      <Participants />
      <div className="flex flex-row gap-15">
        <GameElement image={rockImage} title={"ROCK"} />
        <GameElement image={handImage} title={"PAPER"} />
        <GameElement image={scissorsImage} title={"SCISSORS"} />
      </div>
    </div>
  );
};

export default App;
