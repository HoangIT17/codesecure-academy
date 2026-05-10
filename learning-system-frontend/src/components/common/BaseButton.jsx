import React from 'react';

const BaseButton = ({ children, type = "button", variant = "primary", loading = false, className = "", ...props }) => {
  // Define button variants for consistent styling
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-200",
    outline: "border border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-100",
    danger: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-200",
  };

  return (
    <button
      type={type}
      disabled={loading || props.disabled}
      className={`relative flex items-center justify-center px-6 py-2.5 font-medium rounded-lg transition-all focus:ring-4 outline-none disabled:opacity-70 disabled:cursor-not-allowed
        ${variants[variant]} ${className}`}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {children}
    </button>
  );
};

export default BaseButton;