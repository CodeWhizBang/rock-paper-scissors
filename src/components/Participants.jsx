import React from "react";
import Participant from "./Participant";

const Participants = () => {
  return (
    <div className="flex flex-row gap-10">
      <Participant name={"Player"} points={0}/>
      <p className="text-[#6ff4fd] text-5xl font-bold ">VS</p>
     <Participant name={"CPU"} points={0}/>
    </div>
  );
};

export default Participants;
