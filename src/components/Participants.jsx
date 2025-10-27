import React from "react";
import Participant from "./Participant";
import { useCpu, usePlayer } from "../store/store";

const Participants = () => {

  const playerPoints = usePlayer((state)=> state.score)
  const cpuPoints = useCpu(state => state.score)

  return (
    <div className="flex flex-row gap-10">
      <Participant name={"Player"} points={playerPoints}/>
      <p className="text-[#6ff4fd] text-5xl font-bold ">VS</p>
     <Participant name={"CPU"} points={cpuPoints}/>
    </div>
  );
};

export default Participants;
