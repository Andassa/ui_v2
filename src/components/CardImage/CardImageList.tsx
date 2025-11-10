import React from "react";
import CardImage from "./CardImage";

interface CardItem {
  id: number | string;
  title: string;
  subhead: string;
  supportingText: string;
  imageUrl?: string;
  disabled?: boolean;
  onClick?: () => void;
}

interface CardImageListProps {
  cards: CardItem[];
  gap?: number; // espace entre les cartes, en px
}

const CardImageList: React.FC<CardImageListProps> = ({ cards, gap = 24 }) => {
  return (
    <div
      className="flex flex-wrap"
      style={{
        gap: `${gap}px`,
      }}
    >
      {cards.map((card) => (
        <CardImage
          key={card.id}
          title={card.title}
          subhead={card.subhead}
          supportingText={card.supportingText}
          imageUrl={card.imageUrl}
          disabled={card.disabled}
          onClick={card.onClick}
        />
      ))}
    </div>
  );
};

export default CardImageList;
