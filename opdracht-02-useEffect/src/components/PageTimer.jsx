
import { useState, useEffect } from "react";

function PageTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds(seconds => seconds + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    document.title = `Je bent er al ${seconds} seconden!`;
  }, [seconds]);

  return (
    <div>
      <p>Je bent al {seconds} seconden op deze pagina.</p>
    </div>
  );
}

export default PageTimer;
