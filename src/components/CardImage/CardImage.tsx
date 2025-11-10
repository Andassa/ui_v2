import React, { useState } from "react";
import ImageFile from "../../assets/icons/image.png"; // chemin relatif à ton composant

interface CardImageProps {
  title: string;
  subhead: string;
  supportingText: string;
  imageUrl?: string;
  disabled?: boolean;
  onClick?: () => void;
}

const CardImage: React.FC<CardImageProps> = ({
  title,
  subhead,
  supportingText,
  imageUrl,
  disabled = false,
  onClick,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const backgroundImage = imageUrl || ImageFile;

  // Classes de base pour la carte
  const baseClasses =
    "relative w-[360px] h-[280px] rounded-[16px] border-[1.5px] border-[#E9E4FF] overflow-hidden flex flex-col select-none transition-all duration-200";

  // Classes selon l'état
  let stateClasses = "bg-white";
  if (disabled) stateClasses = "bg-white opacity-50 cursor-not-allowed";
  else if (isActive)
    stateClasses =
      "bg-[#E7E2FF] shadow-[0_4px_8px_-1px_rgba(79,55,191,0.1),0_8px_16px_-1px_rgba(79,55,191,0.05)]";
  else if (isHovered)
    stateClasses =
      "bg-[#F8F6FF] shadow-[0_4px_8px_-1px_rgba(79,55,191,0.1),0_8px_16px_-1px_rgba(79,55,191,0.05)]";

  return (
    <div
      className={`${baseClasses} ${stateClasses}`}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsActive(false);
      }}
      onMouseDown={() => !disabled && setIsActive(true)}
      onMouseUp={() => !disabled && setIsActive(false)}
      onClick={() => !disabled && onClick && onClick()}
    >
      {/* Media */}
      <div
        className="w-full h-[160px] bg-cover bg-center flex-none"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />

      {/* Text content */}
      <div className="flex flex-col justify-between p-4 gap-6 h-[120px] flex-1">
        {/* Headline */}
        <div className="flex flex-col gap-1 w-full">
          <span className="text-[#17161A] font-figtree font-semibold text-[16px] leading-[24px] truncate">
            {title}
          </span>
          <span className="text-[#17161A] font-figtree font-medium text-[12px] leading-[14px] truncate">
            {subhead}
          </span>
        </div>

        {/* Supporting text */}
        <span className="text-[#858489] font-figtree font-medium text-[12px] leading-[16px] truncate">
          {supportingText}
        </span>
      </div>
    </div>
  );
};

export default CardImage;
