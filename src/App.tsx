import type CardType from "./lib/Card.ts";
import Card from "./components/Card/Card.tsx";
import {useState} from "react";
import CardDeck from "./lib/CardDeck.ts";
import PokerHand from "./lib/PokerHand.ts";

const App = () => {
  const [handDeck, setHandDeck] = useState<CardType[]>([]);
  const [deck, setDeck] = useState<CardDeck>(new CardDeck());
  const [combinationHand, setCombinationHand] = useState<string>('');

  const distributeHandDeck = () => {
    const getFiveCards = deck.getCards(5);
    setCombinationHand(new PokerHand(getFiveCards).getOutcome());
    setHandDeck(getFiveCards);
  }

  const updateDeck = () => {
    setCombinationHand('');
    setHandDeck([]);
    setDeck(new CardDeck());
  }

  return (
    <div className="app">
      <div className={"cards-info"}>Cards count: {deck.cardDeck.length}</div>
      <div className={"cards-info"}>{'Combination of round: ' + combinationHand}</div>

      <div className={"cards-wrapper"}>
        <div className={"playingCards faceImages"}>
          {handDeck.map((card: CardType) => (
            <Card
              key={card.suit + card.rank}
              rank={card.rank}
              suit={card.suit}
            />
          ))}
        </div>
        {deck.cardDeck.length > 2 ?
          <button className={"btn"} type={"button"} onClick={distributeHandDeck}>distribute deck</button> :
          <button className={"btn"} type={"button"} onClick={updateDeck}>Update deck</button>
        }
      </div>
    </div>
  );
}

export default App
