import React from "react"

const Button = ({ onClick, children }) => {
  return (
    <button
      onClick={onClick}
      className="
        absolute bottom-2 left-1/2 -translate-x-1/2 
        bg-white text-black font-bold rounded-[25px] px-6 py-3 text-[16px]
        shadow-md transition-all duration-300 hover:bg-black hover:text-white
        sm:px-[14px] sm:py-[7px] sm:text-[12px]
      "
    >
      {children}
    </button>
  )
}

export default Button
