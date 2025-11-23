import Card from "./Card.ts";

class CardDeck {
  public cardDeck: Card[] = [];
  public ranks = [2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K', 'A'];
  public suits: ('diams' | 'hearts' | 'clubs' | 'spades')[] = ['diams', 'hearts', 'clubs', 'spades'];

  constructor() {
    for (let i = 0; i < this.suits.length; i++) {
      for (let j = 0; j < this.ranks.length; j++) {
        this.cardDeck.push(new Card(this.suits[i], this.ranks[j]));
      }
    }
  }

  getCard(): Card {
    const randomNumber = Math.floor(Math.random() * this.cardDeck.length);
    const returnedCard = this.cardDeck[randomNumber];
    this.cardDeck.splice(randomNumber, 1);

    return returnedCard;
  }

  getCards(howMany: number): Card[] {
    const returnedCards: Card[] = [];

    for (let i = 0; i < howMany; i++) {
      returnedCards.push(this.getCard());
    }

    return returnedCards;
  }
}

export default CardDeck;

