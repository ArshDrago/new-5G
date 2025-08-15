"use client";

import { useEffect, useState } from "react";

interface DashboardInitializerProps {
  onComplete: () => void;
}

export function DashboardInitializer({
  onComplete,
}: DashboardInitializerProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete?.(), 200);
          return 100;
        }
        return prev + 2; // Slower progress for better UX
      });
    }, 60); // More gradual animation

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-white dark:bg-gray-900 z-50 flex items-center justify-center">
      <div className="text-center">
        {/* Simple 5G Logo */}
        <div className="mb-8">
          <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
            <div className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-lg">
              5G
            </div>
          </div>
        </div>

        {/* 5G Knowledge Hub Title */}
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          5G Knowledge Hub
        </h2>
        
        {/* Simple loading text */}
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          Setting things up...
        </p>
        
        {/* Progress bar */}
        <div className="w-64 bg-gray-200 dark:bg-gray-700 rounded-full h-3 mx-auto">
          <div 
            className="bg-blue-600 h-3 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <p className="text-gray-500 dark:text-gray-500 mt-4 text-sm">
          {progress}% Complete
        </p>
      </div>
    </div>
  );
}
