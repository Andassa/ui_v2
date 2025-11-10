import { useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";

interface SearchBarProps {
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ placeholder = "Rechercher..." }) => {
  const [query, setQuery] = useState("");

  return (
    <div className="relative w-[500px] h-[48px]">
      <div
        tabIndex={-1}
        className={`
          flex flex-row justify-center items-center gap-[4px]
          px-[20px] py-[4px]
          w-full h-full rounded-[1000px] border-[1.5px]
          bg-[#FFFFFF] border-[#A8A7AE]
          hover:bg-[#F8F6FF] hover:border-[#A8A7AE]
          focus-within:bg-[#E7E2FF] focus-within:border-[#6949FF]
          transition-all duration-200 ease-in-out
        `}
      >
        <FaSearch className="w-[24px] h-[24px] text-[#17161A]" />

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="flex-1 w-[436px] h-[20px]
                     text-[14px] font-medium font-['Figtree']
                     text-[#323236] bg-transparent
                     outline-none placeholder-[#A8A7AE]"
        />

        {query && (
          <button
            onClick={() => setQuery("")}
            className="flex items-center justify-center w-[24px] h-[24px]"
          >
            <FaTimes className="text-[#17161A]" />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
