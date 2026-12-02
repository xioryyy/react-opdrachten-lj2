
import { useState, useEffect } from "react";

function DayQuote() {
  const quotes = [
    "Zondag: Rust is ook productiviteit.",
    "Maandag: Een nieuwe week, een nieuwe kans.",
    "Dinsdag: Kleine stappen leiden tot grote resultaten.",
    "Woensdag: Halverwege, blijf doorgaan!",
    "Donderdag: Je bent verder dan je denkt.",
    "Vrijdag: Het weekend is bijna in zicht!",
    "Zaterdag: Geniet van je vrije tijd."
  ];

  const [quote, setQuote] = useState("");

  useEffect(() => {
    const day = new Date().getDay();
    setQuote(quotes[day]);
  }, []);

  return (
    <div>
      <h2>{quote}</h2>
    </div>
  );
}

export default DayQuote;
