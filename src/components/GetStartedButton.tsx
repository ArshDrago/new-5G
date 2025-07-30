"use client";

import { useCallback, useState } from 'react';

interface GetStartedButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export default function GetStartedButton({ onClick, disabled = false }: GetStartedButtonProps) {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = useCallback(() => {
    if (!disabled && !isClicked) {
      setIsClicked(true);
      onClick();
      // Reset the clicked state after a short delay to prevent double-clicks
      setTimeout(() => setIsClicked(false), 2000);
    }
  }, [onClick, disabled, isClicked]);

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isClicked}
      className="group inline-flex items-center rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
    >
      {isClicked ? (
        <>
          <svg
            className="mr-2 h-5 w-5 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              className="opacity-25"
            />
            <path
              fill="currentColor"
              className="opacity-75"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Starting...
        </>
      ) : (
        <>
          Let&apos;s begin!
          <svg
            className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </>
      )}
    </button>
  );
}
