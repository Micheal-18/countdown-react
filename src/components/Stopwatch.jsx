import React, { useState, useRef, useEffect, useMemo } from "react";
import { FaPlay, FaPause } from "react-icons/fa";

const Stopwatch = () => {
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState(0); // seconds
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  

  const toggleRunning = () => setRunning((prev) => !prev);

  const handleLap = () => {
    if (running) setLaps((prev) => [...prev, time]);
  };

  const handleReset = () => {
    setRunning(false);
    setTime(0);
    setLaps([]);
  };

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTime((t) => t + 1);
      }, 10);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const formatTime = (t) => {
    const hr = String(Math.floor(t / 360000)).padStart(2, '0');
    const min = String(Math.floor(t % 360000 / 6000)).padStart(2, "0");
    const sec = String(Math.floor(t % 6000 /100)).padStart(2, "0");
    const cs = String(t % 100).padStart(2, "0");

    if(hr > 0) {
      return `${hr}:${min}:${sec}.${cs}`;
    } else if (min > 0) {
      return `${min}:${sec}.${cs}`;
    } else {
      return `${sec}.${cs}`;
    }

    // if(cs && parseInt(cs) > 590) {
      
    //   return `${sec}.${cs}`
    // }
    // if (sec && parseInt(sec) > 59) {
      
    //   return `${min}:${sec}.${cs}`
    // }
    // if (min && parseInt(min) > 59) {
      
    //   return `${hr}:${min}:${sec}.${cs}`
    // }
    // return `${hr}:${min}:${sec}.${cs}`;
  }; 

  const sortedLaps = useMemo(() => {
    return [...laps].sort((a, b) => 
       a - b
    );
  }, [laps])

  return (
    <div className="relative flex flex-col items-center space-y-6">
      {/* Display */}
      <span className="absolute top-20 justify-center flex item-center text-3xl font-bold text-gray-800 animate-none">{formatTime(time)}</span>
      <div
        className={`relative w-50 h-50 transition duration-700 infinite border-4  rounded-full flex justify-center items-center ${
          running ? "animate-spin border-gray-400" : "border-yellow-200"
        }`}
      >
        {/* Small dot inside the circle */}
        <div className={`absolute w-4 h-4 top-4 left-5 animate-pulse ${running ? "bg-gray-900" : "bg-yellow-500"} rounded-full`}></div>
      </div>

      {/* Buttons */}
      <div className="flex space-x-4 w-full">
        <button
          onClick={toggleRunning}
          className="flex-1 flex justify-center items-center py-3 rounded-full bg-gray-900 active:scale-90 text-white hover:bg-gray-700 transition text-xl shadow-md"
        >
          {running ? <FaPause /> : <FaPlay />}
        </button>
        <button
          onClick={handleLap}
          disabled={!running}
          className="flex-1 py-3 rounded-full bg-gray-700 text-white hover:bg-gray-600 active:scale-90 transition text-md shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Lap
        </button>
        <button
          onClick={handleReset}
          className="flex-1 py-3 rounded-full bg-red-600 text-white hover:bg-red-500 active:scale-90 transition text-md shadow-md"
        >
          Reset
        </button>
      </div>

      {/* Lap List */}
      {laps.length > 0 && (
        <div className="w-full mt-4">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Laps</h2>
          <ul className="space-y-1  text-gray-700">
            {sortedLaps.map((lap, i) => (
              <li key={i}>
                Lap {i + 1}: {formatTime(lap)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Stopwatch;
