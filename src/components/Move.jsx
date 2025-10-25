import React from "react";
import GameElement from "./GameElement";
import questionMarkImage from "../assets/faq.png";
const Move = () => {
  return (
    <div className="bg-[#3d4046] flex flex-row items-center gap-10 p-10">
      <img
        className="w-30 border-3 border-[#6ff4fd] p-5 rounded-full hover:bg-[#4c5057]"
        src={questionMarkImage}
        alt={"Question Mark"}
      />
      <p className="text-[#75f6fd] text-4xl font-bold">CHOOSE YOUR MOVE!</p>
      <img
        className="w-30 border-3 border-[#6ff4fd] p-5 rounded-full hover:bg-[#4c5057]"
        src={questionMarkImage}
        alt={"Question Mark"}
      />
    </div>
  );
};

export default Move;
