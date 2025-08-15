"use client";

import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/Layouts/DashboardLayout";

export default function RFSIM() {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Dummy release date (you can change this to your expected release date)
  const releaseDate = new Date("2025-12-31T00:00:00");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diff = releaseDate.getTime() - now.getTime();

      if (diff <= 0) {
        clearInterval(interval);
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        setCountdown({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <DashboardLayout>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-stroke dark:border-stroke-dark p-6">
        <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">
                RFSIM + 5G Core
              </h1>
              <p className="text-blue-100 mt-2">
                RF Simulator with realistic radio channel modeling
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-lg px-4 py-2 text-lg font-medium bg-yellow-600 text-white">
              <div className="h-3 w-3 rounded-full bg-yellow-300 animate-pulse"></div>
              Coming Soon
            </div>
          </div>
        </div>

        {/* Coming Soon Content */}
        <div className="flex items-center justify-center py-20">
          <div className="text-center max-w-xl">
            {/* Logo or icon */}
            <div className="mb-6">
              <svg
                className="w-20 h-20 text-blue-600 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>

            {/* Title */}
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Coming Soon
            </h2>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              We're working hard to bring you something awesome. Stay tuned!
            </p>

            {/* Countdown Timer */}
            <div className="flex justify-center gap-4 mb-8">
              {Object.entries(countdown).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div className="bg-blue-600 text-white rounded-lg px-4 py-2 font-mono text-xl font-bold">
                    {value.toString().padStart(2, "0")}
                  </div>
                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 uppercase">
                    {key}
                  </div>
                </div>
              ))}
            </div>

            {/* Back Button */}
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back
            </button>
          </div>
        </div>
              </div>
      </div>
    </DashboardLayout>
  );
}
