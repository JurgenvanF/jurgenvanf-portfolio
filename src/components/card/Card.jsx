import { useCallback, useEffect, useState } from "react";
import "./Card.scss";

// Only one card can be highlighted at a time on a touch screen: this holds the
// function that switches off the card that is lit right now
let switchOffLitCard = null;

const Card = ({ children }) => {
  // On a touch screen there is no hover: a card lights up when a finger lands
  // on it (also if the finger then scrolls) and stays lit until another card
  // is touched
  const [lit, setLit] = useState(false);
  const switchOff = useCallback(() => setLit(false), []);

  const handleTouchStart = () => {
    if (switchOffLitCard && switchOffLitCard !== switchOff) {
      switchOffLitCard();
    }
    switchOffLitCard = switchOff;
    setLit(true);
  };

  useEffect(
    () => () => {
      if (switchOffLitCard === switchOff) switchOffLitCard = null;
    },
    [switchOff],
  );

  return (
    <div
      className={`card__wrapper ${lit ? "card__wrapper--touched" : ""}`}
      onTouchStart={handleTouchStart}
    >
      {children}
    </div>
  );
};

export default Card;
