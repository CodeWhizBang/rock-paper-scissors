import React, { useEffect, useState } from "react";
import GameElement from "./GameElement";
import questionMarkImage from "../assets/faq.png";
import rockImage from "../assets/rock.png";
import paperImage from "../assets/hand.png";
import scissorsImage from "../assets/scissors.png";
import {
  useCpu,
  useGameCondition,
  useGameWinner,
  usePlayer,
} from "../store/store";
const Move = () => {
  const userMove = usePlayer((state) => state.move);
  const cpuMove = useCpu((state) => state.move);
  const userScore = usePlayer((state) => state.score);
  const cpuScore = useCpu((state) => state.score);
  const resetUserScore = usePlayer((state) => state.resetScore);
  const resetCpuScore = useCpu((state) => state.resetScore);
  // const [winner, setWinner] = useState("CHOOSE YOUR MOVE!");
  const winner = useGameWinner((state) => state.winner);
  const updateWinner = useGameWinner((state) => state.updateWinner);
  const updateGameRunning = useGameCondition(
    (state) => state.updateRunning
  );

  useEffect(() => {
    if (userScore >= 5) {
      updateWinner("PLAYER WINS!");
      updateGameRunning(false);
    } else if (cpuScore >= 5) {
      updateWinner("CPU WINS!");
      updateGameRunning(false);
    }
  }, [
    cpuScore,
    userScore,
    resetCpuScore,
    resetUserScore,
    updateWinner,
    updateGameRunning,
  ]);

  const choseImage = (move) => {
    if (move === "ROCK") {
      return rockImage;
    } else if (move === "PAPER") {
      return paperImage;
    } else if (move === "SCISSORS") {
      return scissorsImage;
    } else {
      return questionMarkImage;
    }
  };
  const message = () => {
    if (winner === null) {
      return "CHOOSE YOUR MOVE!";
    } else {
      return winner;
    }
  };
  return (
    <div className="bg-[#3d4046] flex flex-row items-center gap-10 p-10">
      <img
        className="w-30 border-3 border-[#6ff4fd] p-5 rounded-full hover:bg-[#4c5057]"
        src={choseImage(userMove)}
        alt={"Question Mark"}
      />
      <p className="text-[#75f6fd] text-4xl font-bold">{message()}</p>
      <img
        className="w-30 border-3 border-[#6ff4fd] p-5 rounded-full hover:bg-[#4c5057]"
        src={choseImage(cpuMove)}
        alt={"Question Mark"}
      />
    </div>
  );
};

export default Move;
