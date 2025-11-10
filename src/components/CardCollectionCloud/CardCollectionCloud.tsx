import React from "react";
import CloudIcon from "../../assets/icons/Cloud.svg";
import FavoriteIcon from "../../assets/icons/favorite.svg";
import DotIcon from "../../assets/icons/dot_icon.svg";

interface CardCollectionCloudProps {
  avatarText: string;
  collectionName: string;
  creationDate: string;
  disabled?: boolean;
  onClick?: () => void;
}

const CardCollectionCloud: React.FC<CardCollectionCloudProps> = ({
  avatarText,
  collectionName,
  creationDate,
  disabled = false,
  onClick,
}) => {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={`
        relative flex items-center gap-3 px-4 w-[360px] min-w-[240px] max-w-[650px] h-[88px]
        border-[1.5px] rounded-2xl select-none
        transition-all duration-300 ease-out
        ${
          disabled
            ? "bg-white opacity-50 border-[#E9E4FF] cursor-not-allowed"
            : "bg-white border-[#E9E4FF] hover:bg-[#F8F6FF] active:bg-[#E7E2FF] hover:shadow-md active:scale-[0.98]"
        }
      `}
    >
      {/* Avatar */}
      <div
        className={`
          flex items-center justify-center w-10 h-10 rounded-full
          font-inter font-medium text-[16px]
          transition-all duration-300
          ${
            disabled
              ? "bg-[#F0ECFF] text-[#D0C6FF]"
              : "bg-[#F8F6FF] text-[#CCC1FF] group-hover:bg-[#EDE9FF] group-hover:text-[#B5A9FF]"
          }
        `}
      >
        {avatarText}
      </div>

      {/* Texte */}
      <div className="flex flex-col justify-center flex-1 gap-1">
        <div className="flex items-center gap-2">
          <span className="font-figtree font-semibold text-[16px] text-[#17161A] truncate">
            {collectionName}
          </span>
          <img
            src={CloudIcon}
            alt="cloud"
            className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity duration-200"
          />
        </div>
        <span className="font-figtree font-medium text-[12px] text-[#858489]">
          Créé le {creationDate}
        </span>
      </div>

      {/* Actions */}
      <div className="flex flex-col items-center justify-center gap-2 h-full">
        {/* Bouton Favori */}
        <button
          className={`
            flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200
            ${
              disabled
                ? "cursor-not-allowed opacity-50"
                : "hover:bg-[#F1EEFF] active:bg-[#E4DEFF]"
            }
          `}
        >
          <img src={FavoriteIcon} alt="favori" className="w-5 h-5" />
        </button>

        {/* Bouton Plus */}
        <button
          className={`
            flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200
            ${
              disabled
                ? "cursor-not-allowed opacity-50"
                : "hover:bg-[#F1EEFF] active:bg-[#E4DEFF]"
            }
          `}
        >
          <img src={DotIcon} alt="plus" className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default CardCollectionCloud;
