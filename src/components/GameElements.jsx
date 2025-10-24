import React from 'react'
import GameElement from './GameElement'
import rockImage from "../assets/rock.png";
import handImage from "../assets/hand.png";
import scissorsImage from "../assets/scissors.png";
const GameElements = () => {
  return (
    <div className="flex flex-row gap-15">
        <GameElement image={rockImage} title={"ROCK"} />
        <GameElement image={handImage} title={"PAPER"} />
        <GameElement image={scissorsImage} title={"SCISSORS"} />
      </div>
  )
}

export default GameElements