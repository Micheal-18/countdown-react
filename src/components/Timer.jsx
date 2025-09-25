import React, { useEffect, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa";

const Timer = () => {
    const [time, setTime] = useState("");
    const [running, setRunning] = useState();
    const intervalRef = React.useRef(null);

    const parseTimeToSeconds = (t) => {
        if (!t) return 0;
        const parts = t.split(":").map(Number);
        let [hr = 0, min = 0, sec = 0] = parts;
        return hr * 3600 + min * 60 + sec;
    };

    // Convert seconds back into HH:MM:SS
    const formatSecondsToTime = (total) => {
        let hr = String(Math.floor(total / 3600)).padStart(2, "0");
        let min = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
        let sec = String(total % 60).padStart(2, "0");
        return `${hr}:${min}:${sec}`;
    };

    // Add seconds from buttons
    const handleAdd = (seconds) => {
        const currentSeconds = parseTimeToSeconds(time);
        const newTime = currentSeconds + seconds;
        setTime(formatSecondsToTime(newTime));
    };


    const handleChange = (e) => {
        let time = e.target.value.replace(/\D/g, "");
        if (time.length > 6) {
            time = time.slice(0, 6);
        }
        let hr = time.slice(0, 2);
        if (hr && parseInt(hr) > 23) {
            hr = "23";
            console.log(hr)
        }
        let min = time.slice(2, 4);
        if (min && parseInt(min) > 59) {
            min = "59";
            console.log(min)
        }
        let sec = time.slice(4, 6);
        if (sec && parseInt(sec) > 59) {
            sec = "59";
            console.log(sec);

        }
        let formattedTime = hr;
        if (min) {
            formattedTime += ":" + min;
        }
        if (sec) {
            formattedTime += ":" + sec;
        }
        setTime(formattedTime);
    };


    // Toggle countdown
    const handleStart = () => {
        if (!running && parseTimeToSeconds(time) > 0) {
            setRunning(true);
        } else {
            setRunning(false);
        }
    };

    // Countdown logic
    useEffect(() => {
        if (running) {
            intervalRef.current = setInterval(() => {
                setTime((prev) => {
                    let secs = parseTimeToSeconds(prev);
                    if (secs <= 1) {
                        clearInterval(intervalRef.current);
                        setRunning(false);
                        return "00:00:00";
                    }
                    return formatSecondsToTime(secs - 1);
                });
            }, 1000);
        }

        return () => clearInterval(intervalRef.current);
    }, [running]);
    return (
        <>
            <div className="flex flex-col items-center space-y-5">
                <div className="border-b border-gray-300 w-40">
                    <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength="8"
                        placeholder="00:00:00"
                        value={time}
                        onChange={handleChange}
                        className="w-full text-center  text-3xl font-semibold tracking-wide text-gray-800 bg-transparent outline-none" />
                </div>
                <div className="flex space-x-10">
                    <button
                        onClick={() => handleAdd(30)}
                        className="px-4 py-2 rounded-full bg-gray-900 text-white active:scale-90 hover:bg-gray-700 transition text-sm font-semibold"
                    >
                        +0:30
                    </button>
                    <button
                        onClick={() => handleAdd(60)}
                        className="px-4 py-2 rounded-full bg-gray-900 text-white active:scale-90 hover:bg-gray-700 transition text-sm font-semibold"
                    >
                        +1:00
                    </button>
                    <button
                        value={5.0}
                        onClick={() => handleAdd(300)}
                        className="px-4 py-2 rounded-full bg-gray-900 text-white active:scale-90 hover:bg-gray-700 transition text-sm font-semibold"
                    >
                        +5:00
                    </button>
                </div>
            </div>
            <div>
                <button onClick={handleStart} className="w-full flex justify-center items-center py-3 rounded-full bg-gray-900 text-white hover:bg-gray-700 active:scale-90 transition text-xl shadow-md">
                    {running ? <FaPause /> : <FaPlay />}
                </button>
            </div>
        </>
    )
}

export default Timer