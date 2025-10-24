import React from 'react'

const GameElement = ({image, title}) => {
  return (
     <div className="flex flex-col items-center gap-2">
          <div className="border-6 border-[#6ff4fd] p-2 rounded-full  hover:bg-[#363940]">
            <img
              className="w-30 border-3 border-[#6ff4fd] p-5 rounded-full"
              src={image}
              alt={title}
            />
          </div>
          <p className="text-white text-2xl font-bold">{title}</p>
        </div>
  )
}

export default GameElement