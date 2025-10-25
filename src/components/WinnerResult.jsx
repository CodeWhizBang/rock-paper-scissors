import React from "react";

const WinnerResult = ({ winner }) => {
  return (
    <div className="flex flex-row">
      <p className="text-white text-2xl font-bold">
        ROUND WINNER: <span className="text-[#72f3f8]">{winner}</span>{" "}
      </p>
    </div>
  );
};

export default WinnerResult;
