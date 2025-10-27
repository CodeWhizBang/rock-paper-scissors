import React from "react";
import { useWinner } from "../store/store";

const WinnerResult = () => {
  const winner = useWinner((state) => state.winner);

  return (
    <div className="flex flex-row">
      <p className="text-white text-2xl font-bold">
        ROUND WINNER: <span className="text-[#72f3f8]">{winner}</span>{" "}
      </p>
    </div>
  );
};

export default WinnerResult;
