import React, { useState } from "react";

interface DiscussionCardProps {
  text: string;
  disabled?: boolean;
  onClick?: () => void;
}

const DiscussionCard: React.FC<DiscussionCardProps> = ({
  text,
  disabled = false,
  onClick,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  // Classes de base
  const baseClasses =
    "flex flex-row justify-center items-center px-[20px] py-[12px] gap-[10px] rounded-[16px] border-[1.5px] border-[#E9E4FF] transition-all duration-200 select-none";

  // Classes selon l'état
  let stateClasses = "bg-[#F0EDFF]"; // Default
  if (disabled) stateClasses = "bg-[#F0EDFF] opacity-50 cursor-not-allowed";
  else if (isActive) stateClasses = "bg-[#CCC1FF]";
  else if (isHovered) stateClasses = "bg-[#DED7FF]";

  // Position dynamique selon l'état (facultatif si tu veux déplacer la carte sur hover/press)
  let leftPosition = "20px"; // Default
  if (isActive) leftPosition = "700px";
  else if (isHovered) leftPosition = "360px";

  return (
    <div
      className={`${baseClasses} ${stateClasses}`}
      style={{
        width: "280px",
        maxWidth: "600px",
        height: "64px",
        left: leftPosition,
        top: "20px",
      }}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsActive(false);
      }}
      onMouseDown={() => !disabled && setIsActive(true)}
      onMouseUp={() => !disabled && setIsActive(false)}
      onClick={() => !disabled && onClick && onClick()}
    >
      <span
        className="text-[#251A59] font-figtree font-medium text-[14px] leading-[20px] flex items-center"
        style={{
          width: "auto",   // permet au texte de ne pas être tronqué
          minWidth: "240px", 
          height: "40px",
          whiteSpace: "normal", // autorise le wrapping si besoin
        }}
      >
        {text}
      </span>
    </div>
  );
};

export default DiscussionCard;
