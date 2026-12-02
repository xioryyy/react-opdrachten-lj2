import { useEffect, useState } from "react";

function Clock() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <h2 className="clock">
      {currentTime.toLocaleTimeString("nl-NL", {
        hour12: false
      })}
    </h2>
  );
}

export default Clock;