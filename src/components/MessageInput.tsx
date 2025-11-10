
import React, { useState } from "react";
const Plus: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M12 5v14" />
        <path d="M5 12h14" />
    </svg>
);

const Mic: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <rect x="9" y="2" width="6" height="10" rx="3" />
        <path d="M19 11a7 7 0 0 1-14 0" />
        <line x1="12" y1="19" x2="12" y2="23" />
        <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
);

const Send: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M22 2L11 13" />
        <path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
);

interface MessageInputProps {
  disabled?: boolean;
  placeholder?: string;
}

const MessageInput: React.FC<MessageInputProps> = ({
  disabled = false,
  placeholder = "Écrire un message...",
}) => {
  const [message, setMessage] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div
      className={`
        relative flex items-center gap-2
        px-3 py-2
        rounded-full
        border
        w-full max-w-[656px] h-[48px]
        bg-white
        transition-all duration-300
        shadow-sm
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${!disabled && isFocused ? "shadow-lg border-[#6949FF]" : "border-gray-300"}
        ${!disabled && !isFocused ? "hover:shadow-md border-gray-300" : ""}
      `}
    >
      {/* Left Add Button */}
      <button
        type="button"
        className="flex items-center justify-center w-9 h-9 rounded-full hover:bg-gray-100 transition"
        disabled={disabled}
      >
        <Plus className="w-5 h-5 text-gray-700" />
      </button>

      {/* Input */}
      <input
        type="text"
        className="flex-1 outline-none text-gray-900 font-medium placeholder-gray-400 text-sm bg-transparent"
        placeholder={placeholder}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        disabled={disabled}
      />

      {/* Right Icons */}
      <div className="flex items-center gap-2 relative w-9 h-9">
        {/* Micro */}
        <button
          type="button"
          className={`
            absolute inset-0 flex items-center justify-center rounded-full
            transition-all duration-500
            ${message ? "translate-x-[-20px] opacity-0 pointer-events-none" : "translate-x-0 opacity-100"}
            ${!disabled && !message ? "animate-bounce-slow" : ""}
          `}
          disabled={disabled}
        >
          <Mic className="w-5 h-5 text-gray-700" />
        </button>

        {/* Send */}
        <button
          type="button"
          className={`
            absolute inset-0 flex items-center justify-center rounded-full
            bg-gradient-to-br from-[#6949FF] to-[#967FFF]
            text-white
            transition-all duration-500
            ${message ? "translate-x-0 opacity-100 scale-100 shadow-xl" : "translate-x-[20px] opacity-0 scale-90 pointer-events-none"}
            hover:scale-110 hover:shadow-2xl
          `}
          disabled={disabled}
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default MessageInput;
