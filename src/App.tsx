import type CardType from "./lib/Card.ts";
import Card from "./components/Card/Card.tsx";
import {useState} from "react";
import CardDeck from "./lib/CardDeck.ts";

const App = () => {
  const [deck, setDeck] = useState<CardType[]>([])

  const distributeDeck = () => {
    const getFiveCards = new CardDeck().getCards(5);

    setDeck(getFiveCards);
  }

  return (
    <>
      {deck.length > 0 ?
        <div className={"playingCards faceImages"}>
          {deck.map((card: CardType) => (
            <Card
              key={card.suit + card.rank}
              rank={card.rank}
              suit={card.suit}
            />
          ))}
        </div> :
        <button
          type={"button"}
          onClick={distributeDeck}
        >distribute deck</button>
      }
    </>
  );
}

export default App
