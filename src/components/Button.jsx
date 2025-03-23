import React from "react";

const Button = ({ text, variant = "solid", onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg transition-all duration-200 ${
        variant === "solid"
          ? "bg-[var(--primary-color)] text-white hover:opacity-80"
          : "border border-[var(--primary-color)] text-[var(--primary-color)] hover:bg-[var(--primary-color)] hover:text-white"
      }`}
    >
      {text}
    </button>
  );
};

export default Button;
