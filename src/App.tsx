import type CardType from "./lib/Card.ts";
import Card from "./components/Card/Card.tsx";
import {useState} from "react";
import CardDeck from "./lib/CardDeck.ts";


const App = () => {
  const [handDeck, setHandDeck] = useState<CardType[]>([]);
  const [deck, setDeck] = useState<CardDeck>(new CardDeck());

  const distributeHandDeck = () => {
    const getFiveCards = deck.getCards(5);

    setHandDeck(getFiveCards);
  }

  const updateDeck = () => {
    setDeck(new CardDeck());
  }

  return (
    <>
      {deck.cardDeck.length > 4 ?
        <div>
          <div className={"playingCards faceImages"}>
            {handDeck.map((card: CardType) => (
              <Card
                key={card.suit + card.rank}
                rank={card.rank}
                suit={card.suit}
              />
            ))}
          </div>
          <button
            type={"button"}
            onClick={distributeHandDeck}
          >distribute deck
          </button>
        </div>
        :
        <button
          type={"button"}
          onClick={updateDeck}
        >Update deck</button>
      }
    </>
  );
}

export default App
