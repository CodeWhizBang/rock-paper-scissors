import React from "react";
import { useCpu, usePlayer } from "../store/store";

const GameElement = ({ image, title }) => {
  const setPlayerMove = usePlayer((state) => state.updateMove);
  const setCpuMove = useCpu((state) => state.updateMove);
  const onClickHandler = () => {
    setPlayerMove(title);
    const possibleMoves = ["ROCK", "PAPER", "SCISSORS"];
    const randNum = Math.floor(Math.random() * 3);
  
    const move = possibleMoves[randNum];
    setCpuMove(move);
  };

  return (
    <div className="flex flex-col items-center gap-2" onClick={onClickHandler}>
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
