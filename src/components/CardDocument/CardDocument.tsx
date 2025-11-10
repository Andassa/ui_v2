import React from "react";
import DeleteIcon from "../../assets/icons/delete.svg";

interface CardDocumentProps {
  documentName: string;
  createdBy: string;
  creationDate: string;
  active?: boolean;
  disabled?: boolean;
  onToggle?: (active: boolean) => void;
  onDelete?: () => void;
}

const CardDocument: React.FC<CardDocumentProps> = ({
  documentName,
  createdBy,
  creationDate,
  active = true,
  disabled = false,
  onToggle,
  onDelete,
}) => {
  return (
    <div
      className={`
        relative flex items-center justify-between px-4 w-[480px] min-w-[360px] h-[76px]
        border-[1.5px] rounded-[16px] select-none
        transition-all duration-200 ease-out
        ${disabled
          ? "bg-white opacity-50 border-[#E9E4FF] cursor-not-allowed"
          : "bg-white border-[#E9E4FF] hover:bg-[#F8F6FF] hover:shadow-[0_4px_8px_-1px_rgba(79,55,191,0.1),0_8px_16px_-1px_rgba(79,55,191,0.05)] active:bg-[#E7E2FF] active:shadow-[0_4px_8px_-1px_rgba(79,55,191,0.1),0_8px_16px_-1px_rgba(79,55,191,0.05)]"}
      `}
    >
      {/* Switch à gauche */}
      <button
        disabled={disabled}
        onClick={() => onToggle && onToggle(!active)}
        className={`
          relative w-10 h-5 flex-shrink-0 rounded-full transition-colors duration-200
          ${disabled ? "bg-gray-300 cursor-not-allowed" : active ? "bg-[#6949FF]" : "bg-gray-200"}
        `}
      >
        <span
          className={`
            absolute top-1/2 left-[2px] w-4 h-4 bg-white rounded-full shadow
            transform -translate-y-1/2 transition-transform duration-200
            ${active ? "translate-x-[20px]" : "translate-x-0"}
          `}
        ></span>
      </button>

      {/* Texte centré verticalement */}
      <div className="flex flex-col justify-center flex-1 px-4 gap-1 items-center text-center">
        <span className="font-figtree font-semibold text-[16px] text-[#17161A] truncate">
          {documentName}
        </span>
        <span className="font-figtree font-medium text-[12px] text-[#858489] truncate">
          Créé le {creationDate} par {createdBy}
        </span>
      </div>

      {/* Delete à droite */}
      <button
        onClick={onDelete}
        disabled={disabled}
        className={`
          flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200
          ${disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-[#F1EEFF] active:bg-[#E4DEFF]"}
        `}
      >
        <img src={DeleteIcon} alt="delete" className="w-5 h-5" />
      </button>
    </div>
  );
};

export default CardDocument;
