import type Card from "./Card.ts";

interface allCard {
  [key: string]: number;
}

class PokerHand {
  public cardsHand: Card[];

  constructor(cardsHand: Card[]) {
    this.cardsHand = cardsHand;
  }

  getOutcome() {
    let combinationHand = 'Combination of round: ';
    const allCardRanks: allCard = {
      '2': 0,
      '3': 0,
      '4': 0,
      '5': 0,
      '6': 0,
      '7': 0,
      '8': 0,
      '9': 0,
      '10': 0,
      'J': 0,
      'Q': 0,
      'K': 0,
      'A': 0,
    }
    let isFlash = true;

    this.cardsHand.forEach((card: Card) => {
      allCardRanks[card.rank] = allCardRanks[card.rank] + 1;

      if (card.suit !== this.cardsHand[0].suit) {
        isFlash = false;
      }
    })
    const valuesOfAllCard = Object.values(allCardRanks);
    const pairsCount = valuesOfAllCard.filter(value => {
      if (value === 2) {
        return true;
      }
    })

    if (pairsCount.length === 1) {
      combinationHand += 'One pair';
    } else if (pairsCount.length === 2) {
      combinationHand += 'Two pair';
    } else if (valuesOfAllCard.includes(3)) {
      combinationHand += 'Three pair';
    } else if (isFlash) {
      combinationHand += 'Flash';
    } else {
      combinationHand += 'High card';
    }

    return combinationHand;
  }
}

export default PokerHand;