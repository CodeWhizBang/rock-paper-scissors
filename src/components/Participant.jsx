import React from 'react'

const Participant = ({name, points}) => {
  return (
   <p className="text-[#6ff4fd] text-4xl font-bold ">{name}: {points}</p>
  )
}

export default Participant