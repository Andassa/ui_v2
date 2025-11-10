import React, { useState } from "react";
import AvatarPlaceholder from "../../assets/icons/avatar_placeholder.svg";
import DeleteIcon from "../../assets/icons/delete.svg";

interface CardMemberKanbanProps {
  name: string;
  email: string;
  disabled?: boolean;
  onDelete?: () => void;
}

const CardMemberKanban: React.FC<CardMemberKanbanProps> = ({
  name,
  email,
  disabled = false,
  onDelete,
}) => {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <div
      className={`
        relative flex items-center w-[480px] min-w-[360px] h-[76px] p-4 gap-3
        rounded-[16px] border-[1.5px] transition-all duration-200
        ${
          disabled
            ? "bg-white opacity-50 border-[#E9E4FF] cursor-not-allowed"
            : isPressed
            ? "bg-[#E7E2FF] border-[#E9E4FF] shadow-[0_4px_8px_-1px_rgba(79,55,191,0.1),0_8px_16px_-1px_rgba(79,55,191,0.05)]"
            : "bg-white border-[#E9E4FF] hover:bg-[#F8F6FF] hover:shadow-md"
        }
      `}
      onMouseDown={() => !disabled && setIsPressed(true)}
      onMouseUp={() => !disabled && setIsPressed(false)}
      onMouseLeave={() => !disabled && setIsPressed(false)}
    >
      {/* Avatar */}
      <div className="relative flex-none w-10 h-10 rounded-full bg-[#F8F6FF] flex items-center justify-center">
        <img
          src={AvatarPlaceholder}
          alt="avatar"
          className="absolute inset-1/4 w-1/2 h-1/2 object-contain"
        />
      </div>

      {/* Texte */}
      <div className="flex flex-col justify-center flex-grow gap-1">
        <span className="text-[#17161A] font-figtree font-semibold text-[16px] leading-[24px] truncate">
          {name}
        </span>
        <span className="text-[#858489] font-figtree font-medium text-[12px] leading-[16px] truncate">
          {email}
        </span>
      </div>

      {/* Actions */}
      <div className="flex flex-col justify-center items-center gap-2 flex-none w-11 h-full">
        <button
          onClick={onDelete}
          disabled={disabled}
          className={`
            relative flex justify-center items-center w-9 h-9 rounded-full
            transition-colors duration-200
            ${disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-[#F1EEFF] active:bg-[#E4DEFF]"}
          `}
        >
          <img
            src={DeleteIcon}
            alt="delete"
            className="absolute inset-1/4 w-1/2 h-1/2 object-contain"
          />
        </button>
      </div>
    </div>
  );
};

export default CardMemberKanban;
