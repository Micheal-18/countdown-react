import React, { useState } from 'react'
import Countdown from './components/Countdown'

const App = () => {
  const [time, setTime] = useState("");
  return (
    <Countdown time={time} setTime={setTime} />
  )
}

export default App