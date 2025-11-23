class Card {
  public rank: string | number;
  public suit: 'diams' | 'hearts' | 'clubs' | 'spades';

  constructor(suit: 'diams' | 'hearts' | 'clubs' | 'spades', rank: string | number) {
    this.rank = rank;
    this.suit = suit;
  }
}

export default Card;