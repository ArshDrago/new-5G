"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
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
      <Breadcrumb pageName="RFSIM + 5G Core" />
      <div className="bg-gray-1 dark:bg-[#020d1a] flex items-center justify-center p-6">
        <div className="text-center max-w-xl">
          {/* Logo or icon */}
          <div className="mb-6">
            <svg
              className="w-20 h-20 text-primary mx-auto"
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
          <h1 className="text-4xl font-bold text-dark dark:text-white mb-4">
            Coming Soon
          </h1>

          {/* Description */}
          <p className="text-dark-5 dark:text-dark-6 mb-8">
            We're working hard to bring you something awesome. Stay tuned!
          </p>

          {/* Countdown Timer */}
          <div className="flex justify-center gap-4 mb-8">
            {Object.entries(countdown).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="bg-primary text-white rounded-lg px-4 py-2 font-mono text-xl font-bold">
                  {value.toString().padStart(2, "0")}
                </div>
                <div className="mt-2 text-xs text-dark-5 dark:text-dark-6 uppercase">
                  {key}
                </div>
              </div>
            ))}
          </div>

          {/* Back Button */}
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold shadow-lg hover:bg-primary/90 transition-all"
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
    </DashboardLayout>
  );
}
