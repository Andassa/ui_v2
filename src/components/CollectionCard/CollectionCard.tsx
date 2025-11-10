import React, { useState } from "react";
import DotIcon from "../../assets/icons/dot_icon.svg";
import FavoriteIcon from "../../assets/icons/favorite.svg";

interface CollectionCardProps {
  collectionName: string;
  createdBy: string;
  createdAt: string;
  disabled?: boolean;
}

const CollectionCard: React.FC<CollectionCardProps> = ({
  collectionName,
  createdBy,
  createdAt,
  disabled = false,
}) => {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [switchOn, setSwitchOn] = useState(false);

  const cardClasses = () => {
    if (disabled)
      return "bg-white opacity-50 border border-[#E9E4FF] rounded-[16px]";
    if (pressed)
      return "bg-[#E7E2FF] border border-[#E9E4FF] shadow-[0_4px_8px_-1px_rgba(79,55,191,0.1),0_8px_16px_-1px_rgba(79,55,191,0.05)] rounded-[16px]";
    if (hover)
      return "bg-[#F8F6FF] border border-[#E9E4FF] shadow-[0_4px_8px_-1px_rgba(79,55,191,0.1),0_8px_16px_-1px_rgba(79,55,191,0.05)] rounded-[16px]";
    return "bg-white border border-[#E9E4FF] rounded-[16px]";
  };

  return (
    <div
      className={`relative flex flex-row items-center justify-between gap-3 w-[450px] min-w-[240px] max-w-[750px] h-[88px] p-3 transition-all duration-200 ease-in-out ${cardClasses()}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
    >
      {/* Switch à gauche */}
      <div
        className={`relative flex items-center justify-center w-[32px] h-[20px] rounded-full p-[2px] cursor-pointer transition-colors duration-200 ${
          switchOn ? "bg-[#6949FF]" : "bg-gray-300"
        }`}
        onClick={() => setSwitchOn(!switchOn)}
      >
        <div
          className={`absolute w-[16px] h-[16px] bg-white rounded-full shadow-[0_0.1px_0.3px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.2)] transition-all duration-200 ${
            switchOn ? "right-[2px]" : "left-[2px]"
          }`}
        />
      </div>

      {/* Texte centré */}
      <div className="flex flex-col justify-center items-center gap-1 w-[346px] h-[44px] text-center">
        <div className="font-[Figtree] font-semibold text-[16px] leading-[24px] text-[#17161A]">
          {collectionName}
        </div>
        <div className="font-[Figtree] font-medium text-[12px] leading-[16px] text-[#858489]">
          Créé par {createdBy} • {createdAt}
        </div>
      </div>

      {/* Actions à droite */}
      <div className="flex flex-col justify-center items-center gap-2 w-[40px] h-[88px] p-1">
        <button className="relative flex justify-center items-center w-[36px] h-[36px] p-1 rounded-full hover:scale-110 active:scale-95">
          <img
            src={FavoriteIcon}
            alt="favorite"
            className="w-[20px] h-[20px]"
          />
        </button>
        <button className="relative flex justify-center items-center w-[36px] h-[36px] p-1 rounded-full hover:scale-110 active:scale-95">
          <img
            src={DotIcon}
            alt="more"
            className="w-[20px] h-[20px]"
          />
        </button>
      </div>
    </div>
  );
};

export default CollectionCard;
