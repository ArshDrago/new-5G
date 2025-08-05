"use client";
import { useState } from "react";
import { useParams } from "next/navigation";

export default function PacketCapture() {
  const params = useParams();
  const userId = params.userId as string;
  const [error, setError] = useState("");

  const handlePingClick = () => {
    setError("Packet capture functionality requires integration with your separate 5G backend repository. Please connect to your backend services for live packet analysis.");
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">Packet Capture</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Real-time 5G packet analysis for user: {userId}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="mb-4">
          <button
            onClick={handlePingClick}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Start Capture
          </button>
        </div>

        {error && (
          <div className="bg-yellow-100 dark:bg-yellow-900 border border-yellow-400 text-yellow-700 dark:text-yellow-300 px-4 py-3 rounded mb-4">
            <p>{error}</p>
          </div>
        )}

        <div className="border border-gray-200 dark:border-gray-700 rounded p-4">
          <p className="text-gray-500 dark:text-gray-400 text-center">
            Connect to your 5G backend repository to enable live packet capture and analysis.
          </p>
        </div>
      </div>
    </div>
  );
}
