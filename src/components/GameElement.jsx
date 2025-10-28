import React from "react";
import {
  useCpu,
  useGameCondition,
  usePlayer,
  useRoundWinner,
} from "../store/store";

const GameElement = ({ image, title }) => {
  const setPlayerMove = usePlayer((state) => state.updateMove);
  const setCpuMove = useCpu((state) => state.updateMove);

  const setRoundWinner = useRoundWinner((state) => state.updateWinner);
  const increasePlayerScore = usePlayer((state) => state.increaseScore);
  const increaseCpuScore = useCpu((state) => state.increaseScore);

  const gameCondition = useGameCondition((state) => state.running);

  const onClickHandler = () => {
    setPlayerMove(title);
    const possibleMoves = ["ROCK", "PAPER", "SCISSORS"];
    const randNum = Math.floor(Math.random() * 3);

    const cpuMove = possibleMoves[randNum];
    setCpuMove(cpuMove);
    decideRoundWinner(title, cpuMove);
  };

  const decideRoundWinner = (playerMove, cpuMove) => {
    if (playerMove === cpuMove) {
      setRoundWinner("TIE");
    } else if (
      (playerMove === "ROCK" && cpuMove === "SCISSORS") ||
      (playerMove === "PAPER" && cpuMove === "ROCK") ||
      (playerMove === "SCISSORS" && cpuMove === "PAPER")
    ) {
      setRoundWinner("PLAYER");
      increasePlayerScore();
    } else {
      // otherwise CPU wins
      setRoundWinner("CPU");
      increaseCpuScore();
    }
  };

  return (
    <div
      className="flex flex-col items-center gap-2"
      onClick={gameCondition && onClickHandler}
    >
      <div className="border-6 border-[#6ff4fd] p-2 rounded-full  hover:bg-[#363940]">
        <img
          className="w-30 border-3 border-[#6ff4fd] p-5 rounded-full"
          src={image}
          alt={title}
        />
      </div>
      <p className="text-white text-2xl font-bold">{title}</p>
    </div>
  );
};

export default GameElement;
