"use client";

import { useEffect, useState } from "react";

interface LoadingPageProps {
  onComplete?: () => void;
}

export function LoadingPage({ onComplete }: LoadingPageProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete?.(), 200); // Faster completion
          return 100;
        }
        return prev + 5; // Faster progress increment
      });
    }, 50); // More frequent updates for smoother animation

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        {/* Simple spinner */}
        <div className="relative w-16 h-16 mx-auto mb-8">
          <div className="absolute inset-0 border-4 border-blue-200 dark:border-blue-800 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
        
        {/* Simple text */}
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          Loading Dashboard
        </h2>
        
        {/* Progress bar */}
        <div className="w-64 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mx-auto">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <p className="text-gray-600 dark:text-gray-400 mt-4">
          {progress}% Complete
        </p>
      </div>
    </div>
  );
}

export default LoadingPage;
