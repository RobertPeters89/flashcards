export type Card = {
  id: string;
  question: string;
  answer: string;
  topic: string;
  known: boolean;
};

export type NewCard = {
  question: string;
  answer: string;
  topic: string;
};

export type CardFormProps = Readonly<{
  onCardAdded: () => void;
}>;

export type CardListProps = Readonly<{
  cards: Card[];
  onCardUpdate: () => void;
}>;

export type CardItemProps = Readonly<{
  card: Card;
  onCardUpdate: () => void;
}>;