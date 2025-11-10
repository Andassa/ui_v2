import React, { useState } from "react";
import DotIcon from "../../assets/icons/dot_icon.svg";
import FavoriteIcon from "../../assets/icons/favorite.svg";

interface ProjectCardProps {
  projectName: string;
  createdBy: string;
  createdAt: string;
  disabled?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  projectName,
  createdBy,
  createdAt,
  disabled = false,
}) => {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);

  // Définition des classes selon l'état
  const cardClasses = () => {
    if (disabled) return "bg-white opacity-50 border border-[#E9E4FF]";
    if (pressed)
      return "bg-[#E7E2FF] border border-[#E9E4FF] shadow-[0_4px_8px_-1px_rgba(79,55,191,0.1),0_8px_16px_-1px_rgba(79,55,191,0.05)]";
    if (hover)
      return "bg-[#F8F6FF] border border-[#E9E4FF] shadow-[0_4px_8px_-1px_rgba(79,55,191,0.1),0_8px_16px_-1px_rgba(79,55,191,0.05)]";
    return "bg-white border border-[#E9E4FF]";
  };

  return (
    <div
      className={`relative flex flex-row items-center gap-3 p-3 rounded-[16px] w-[360px] min-w-[240px] max-w-[650px] h-[113px] transition-all duration-200 ease-in-out ${cardClasses()}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
    >
      {/* Avatar */}
      <div className="relative w-[40px] h-[40px] bg-[#F8F6FF] rounded-full flex items-center justify-center text-[#CCC1FF] font-medium text-[16px] leading-[24px]">
        {projectName[0]}
      </div>

      {/* Texte projet */}
      <div className="flex flex-col justify-start gap-2 w-[248px] h-[89px]">
        <div className="text-[#17161A] font-semibold text-[16px] leading-[24px]">
          {projectName}
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-[#858489] font-medium text-[12px] leading-[16px]">
            Créé par {createdBy}
          </div>
          <div className="text-[#858489] font-medium text-[11px] leading-[13px]">
            Créé le {createdAt}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col justify-between items-center gap-2 w-[40px] h-[113px]">
        <button className="flex items-center justify-center w-[36px] h-[36px] rounded-full transition-transform duration-150 hover:scale-110 active:scale-95">
          <img src={FavoriteIcon} alt="favorite" className="w-[20px] h-[20px]" />
        </button>
        <button className="flex items-center justify-center w-[36px] h-[36px] rounded-full transition-transform duration-150 hover:scale-110 active:scale-95">
          <img src={DotIcon} alt="more" className="w-[20px] h-[20px]" />
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
