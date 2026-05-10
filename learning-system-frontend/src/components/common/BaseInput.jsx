import React from 'react';

const BaseInput = ({ label, type = "text", error, className = "", ...props }) => {
  return (
    <div className={`flex flex-col mb-4 ${className}`}>
      {label && (
        <label className="mb-1 text-sm font-semibold text-gray-700">
          {label}
        </label>
      )}
      <input
        type={type}
        className={`px-4 py-2 border rounded-lg outline-none transition-all
          ${error ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100'}
          disabled:bg-gray-100 disabled:cursor-not-allowed`}
        {...props}
      />
      {error && <span className="mt-1 text-xs text-red-500">{error}</span>}
    </div>
  );
};

export default BaseInput;