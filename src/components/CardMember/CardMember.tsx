import React from "react";
import AvatarPlaceholder from "../../assets/icons/avatar_placeholder.svg";
import DotIcon from "../../assets/icons/dot_icon.svg";

interface CardMemberProps {
  name: string;
  email: string;
  disabled?: boolean;
  onClick?: () => void;
}

const CardMember: React.FC<CardMemberProps> = ({
  name,
  email,
  disabled = false,
  onClick,
}) => {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={`
        group relative flex items-center justify-between
        w-[480px] min-w-[360px] h-[76px]
        px-4 pr-2 gap-3 rounded-2xl border-[1.5px]
        transition-all duration-300 ease-out
        ${
          disabled
            ? "bg-white border-[#E9E4FF] opacity-50 cursor-not-allowed"
            : "bg-white border-[#E9E4FF] hover:bg-[#F8F6FF] active:bg-[#E7E2FF] hover:shadow-md active:shadow-lg"
        }
      `}
    >
      {/* Partie gauche : avatar + infos */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className={`
          flex items-center justify-center w-10 h-10 rounded-full
          ${disabled ? "bg-[#F0ECFF]" : "bg-[#F8F6FF] group-hover:bg-[#EDE9FF]"}
        `}>
          <img src={AvatarPlaceholder} alt="avatar" className="w-5 h-5" />
        </div>

        {/* Texte */}
        <div className="flex flex-col justify-center">
          <span className="font-figtree font-semibold text-[16px] text-[#17161A] leading-[24px]">
            {name}
          </span>
          <span className="font-figtree font-medium text-[12px] text-[#858489] leading-[16px]">
            {email}
          </span>
        </div>
      </div>

      {/* Partie droite : actions */}
      <div className="flex flex-col justify-center items-center h-full px-1">
        <button
          className={`
            flex items-center justify-center w-9 h-9 rounded-full
            transition-all duration-200
            ${disabled ? "cursor-not-allowed opacity-50" : "hover:bg-[#F1EEFF] active:bg-[#E4DEFF]"}
          `}
        >
          <img src={DotIcon} alt="options" className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default CardMember;
