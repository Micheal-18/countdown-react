import React, { useEffect, useState } from "react";
import { RiClockwiseLine, RiTimerLine } from "react-icons/ri";
import { CgMinimize } from "react-icons/cg";
import { FaPlay } from "react-icons/fa";
import Timer from "./Timer";
import Stopwatch from "./Stopwatch";

const Countdown = () => {

  const [minimize, setMinimize] = useState(false)
  const [active, setActive] = useState("timer")

  const handleMinimize = () => {
    setMinimize(!minimize);
  }


  return (
    <section className="relative w-full h-screen flex justify-center items-center bg-gray-900 text-white px-4">
      <div className={`flex flex-col items-center justify-center w-full h-screen ${ minimize ? "max-w-6xl max-h-screen": "max-w-md "} transition-all duration-500`}>
        {/* Title */}
        <h1 className="text-5xl font-extrabold tracking-wide mb-8">Countdown</h1>

        {/* Card */}
        <div className={`flex flex-col p-6 ${minimize ? 'space-y-20' : 'space-y-10'} w-full bg-white rounded-2xl shadow-2xl text-gray-900`}>
          {/* Top Buttons */}
          <div className="flex justify-between items-center">
            <div className="flex space-x-3">
              <button onClick={() => { setActive("timer") }} className={`flex active:scale-90 items-center px-4 py-2 rounded-full transition gap-2 text-sm font-medium ${active === "timer"
                ? "bg-gray-900 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}>
                <RiTimerLine className="text-gray-700" />
                Timer
              </button>
              <button
                onClick={() => setActive("stopwatch")}
                className={`flex active:scale-90 items-center px-4 py-2 rounded-full transition gap-2 text-sm font-medium ${active === "stopwatch"
                  ? "bg-gray-900 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
              ><RiClockwiseLine /> Stopwatch </button>
            </div>
            <CgMinimize onClick={handleMinimize} className={`${minimize ? "text-xl" : "text-4xl"} active:scale-90 text-gray-700  cursor-pointer hover:text-black transition-all duration-500`} />
          </div>


          {active === 'timer'
            && <Timer />}
          {active === 'stopwatch' && <Stopwatch />}

          {/* Input + Add Time
          <div  className="flex flex-col items-center space-y-5">
            <div className="border-b border-gray-300 w-40">
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength="8"
                placeholder="00:00:00"
                value={time}
                onChange={handleChange}
                className="w-full text-center  text-2xl font-semibold tracking-wide text-gray-800 bg-transparent outline-none"
              />
            </div>
            <div className="flex space-x-4">
              <button onClick={() => handleAdd(30)} className="px-4 py-2 rounded-full bg-gray-900 text-white hover:bg-gray-700 transition text-sm font-semibold">
                +0:30
              </button>
              <button onClick={() => handleAdd(60)} className="px-4 py-2 rounded-full bg-gray-900 text-white hover:bg-gray-700 transition text-sm font-semibold">
                +1:00
              </button>
              <button value={5.00} onClick={() => handleAdd(300)} className="px-4 py-2 rounded-full bg-gray-900 text-white hover:bg-gray-700 transition text-sm font-semibold">
                +5:00
              </button>
            </div>
          </div> */}

          {/* Play Button */}
          {/* <div>
            <button onClick={handleStart} className="w-full flex justify-center items-center py-3 rounded-full bg-gray-900 text-white hover:bg-gray-700 transition text-xl shadow-md">
              <FaPlay />
            </button>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Countdown;
