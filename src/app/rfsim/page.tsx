"use client";

import { DashboardLayout } from "@/components/Layouts/DashboardLayout";

export default function RFSIM() {
  return (
    <DashboardLayout>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-700 to-gray-800 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">
                RFSIM + 5G Core
              </h1>
              <p className="text-blue-100 mt-2">
                RF Simulator with radio channel modeling
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-lg px-4 py-2 text-lg font-medium bg-yellow-600 text-white">
              Coming Soon
            </div>
          </div>
        </div>

        {/* Coming Soon Content */}
        <div className="flex items-center justify-center py-20">
          <div className="text-center max-w-xl">
            {/* Icon */}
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
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              RFSIM Coming Soon
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              This feature will provide RF simulation capabilities with realistic radio channel modeling for testing 5G deployments.
            </p>
          </div>
        </div>
              </div>
      </div>
    </DashboardLayout>
  );
}
