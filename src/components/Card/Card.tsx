interface Props {
  rank: number | string;
  suit: 'diams' | 'hearts' | 'clubs' | 'spades';
}

const Card: React.FC<Props> = ({rank, suit}) => {
  const suitsObject = {
    'diams': '♦',
    'hearts': '♥',
    'clubs': '♣',
    'spades': '♠',
  }

  return (
    <span className={`card rank-${typeof rank === "string" ? rank.toLowerCase() : rank} ${suit}`}>
      <span className="rank">{typeof rank === "string" ? rank.toUpperCase() : rank}</span>
      <span className="suit">{suitsObject[suit]}</span>
    </span>
  );
};

export default Card;