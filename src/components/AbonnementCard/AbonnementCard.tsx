import React, { useState } from "react";
import ArrowIcon from "../../assets/icons/arrow_black.svg";
import SellIcon from "../../assets/icons/sell.svg";
import SellLargeIcon from "../../assets/icons/sell_large.svg";

interface CardProps {
  title: string;
  price: string;
  credits: string;
  isBestSeller?: boolean;
  isPromo?: boolean;
  color?: "black" | "violet";
}

const AbonnementCard: React.FC<CardProps> = ({
  title,
  price,
  credits,
  isBestSeller = false,
  isPromo = false,
  color = "violet",
}) => {
  const [hovered, setHovered] = useState(false);

  // Couleurs exactes
  const bgColor = color === "black" ? "#17161A" : "#F8F6FF";
  const textColor = color === "black" ? "#FFFFFF" : "#17161A";
  const borderColor = color === "black" ? "transparent" : "#E9E4FF";

  // Icône de fond selon hover
  const iconSrc = hovered ? SellLargeIcon : SellIcon;

  return (
    <div
      className="relative rounded-xl shadow-md transition-transform duration-300"
      style={{
        width: 350,
        height: 152,
        backgroundColor: bgColor,
        color: textColor,
        border: `1px solid ${borderColor}`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Contenu principal */}
      <div className="flex flex-col justify-between h-full p-[20px]">
        {/* Top: titre, crédits et badges */}
        <div className="flex justify-between">
          <div className="flex flex-col gap-[6px]">
            <h3
              style={{ fontSize: 20, fontWeight: 700, lineHeight: "24px" }}
            >
              {title}
            </h3>
            <p
              style={{ fontSize: 14, fontWeight: 500, lineHeight: "20px" }}
            >
              {credits}
            </p>
          </div>

          {/* Badges */}
          <div className="flex flex-col gap-[6px]">
            {isBestSeller && (
              <div
                className="px-[10px] py-[4px] rounded-full"
                style={{
                  backgroundColor: "#FFFFFF",
                  boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
                  fontSize: 12,
                  fontWeight: 500,
                  color: "#17161A",
                  textAlign: "center",
                }}
              >
                Best-seller
              </div>
            )}
            {isPromo && (
              <div
                className="px-[10px] py-[4px] rounded-full"
                style={{
                  backgroundColor: "#FFE066",
                  boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
                  fontSize: 12,
                  fontWeight: 500,
                  color: "#17161A",
                  textAlign: "center",
                }}
              >
                -20%
              </div>
            )}
          </div>
        </div>

        {/* Bottom: prix et bouton */}
        <div className="flex justify-between items-center">
          <span style={{ fontSize: 24, fontWeight: 600 }}>{price}</span>
          <div
            className="w-9 h-9 flex justify-center items-center rounded-full shadow-md"
            style={{ backgroundColor: "#FFFFFF" }}
          >
            <img src={ArrowIcon} alt="arrow" className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Icône de fond */}
      <img
        src={iconSrc}
        alt="sell-icon"
        className="absolute transition-all duration-500"
        style={{
          top: 12,
          left: 164,
          width: 128,
          height: 128,
          opacity: color === "black" ? 0.08 : hovered ? 0.3 : 0.1,
          transform: hovered ? "scale(1.25)" : "scale(1)",
        }}
      />
    </div>
  );
};

export default AbonnementCard;
