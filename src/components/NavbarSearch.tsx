import { useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";

interface NavbarSearchProps {
  placeholder?: string;
}

const NavbarSearch: React.FC<NavbarSearchProps> = ({ placeholder = "Rechercher..." }) => {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative w-[400px] max-w-[500px] h-[36px]">
      <div
        className={`
          flex flex-row items-center justify-center gap-[4px]
          px-[16px] py-[4px]
          w-full h-full rounded-[1000px] border-[1.5px]
          transition-all duration-200 ease-in-out
          ${isFocused
            ? "bg-[#E7E2FF] border-[#6949FF]" // FOCUSED
            : "bg-white border-[#323236]"     // DEFAULT
          }
          hover:bg-[#F8F6FF] hover:border-[#323236]   // HOVER
        `}
      >
        {/* Search Icon */}
        <FaSearch className="w-[18px] h-[18px] text-[#17161A]" />

        {/* Input Text */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="flex-1 h-[16px]
                     text-[12px] font-medium font-['Figtree']
                     text-[#323236]
                     bg-transparent outline-none
                     placeholder-[#A8A7AE]"
        />

        {/* Close (Clear) Button */}
        {query && (
          <button
            onClick={() => setQuery("")}
            className="flex items-center justify-center w-[18px] h-[18px]"
          >
            <FaTimes className="text-[#17161A]" />
          </button>
        )}
      </div>
    </div>
  );
};

export default NavbarSearch;
