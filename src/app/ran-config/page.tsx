"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/Layouts/DashboardLayout";
import { RadioIcon, WifiIcon } from "lucide-react";

export default function RANConfigPage() {
  const [selectedRAN, setSelectedRAN] = useState<string>("");
  const router = useRouter();

  const handleRANSelect = (ranType: string) => {
    setSelectedRAN(ranType);
  };

  const handleProceed = () => {
    if (selectedRAN === "rfsim") {
      router.push(`/rfsim`);
    } else if (selectedRAN === "ueransim") {
      router.push(`/ueransim`);
    } else {
      console.error("Unknown RAN type selected");
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-lg p-8 text-white">
          <div className="flex items-center space-x-3 mb-4">
            <RadioIcon className="w-8 h-8" />
            <h1 className="text-3xl font-bold">RAN Configuration</h1>
          </div>
          <p className="text-blue-100 text-lg">
            Select the Radio Access Network (RAN) type for your 5G setup
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-card border border-stroke dark:border-stroke-dark">
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* RFSIM Option */}
              <div
                className={`relative cursor-pointer rounded-xl border-2 p-6 transition-all duration-200 hover:shadow-lg ${
                  selectedRAN === "rfsim"
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md"
                    : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-300 dark:hover:border-blue-600"
                }`}
                onClick={() => handleRANSelect("rfsim")}
              >
                <div className="text-left">
                  <div className="mb-6 flex items-center">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-full mr-4 ${
                        selectedRAN === "rfsim"
                          ? "bg-blue-500 text-white"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                      }`}
                    >
                      <WifiIcon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      RF Simulator (RFSIM)
                    </h3>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Description:
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Software-based RF simulation that lets you test without any
                      physical hardware.
                    </p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Key Benefits:
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2"></div>
                        No need for expensive radio units or antennas
                      </li>
                      <li className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2"></div>
                        Rapid setup and teardown ideal for CI/CD pipelines
                      </li>
                      <li className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2"></div>
                        Perfect for early development, debugging, and automated testing
                      </li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      How to Use:
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Connect to your backend repository which launches Docker containers with RFSIM configuration. 
                      This spins up a fully virtualized radio environment that your 5GC can register against.
                    </p>
                  </div>
                </div>

                {selectedRAN === "rfsim" && (
                  <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-white">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div>

              {/* UERANSIM Option */}
              <div
                className={`relative cursor-pointer rounded-xl border-2 p-6 transition-all duration-200 hover:shadow-lg ${
                  selectedRAN === "ueransim"
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md"
                    : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-300 dark:hover:border-blue-600"
                }`}
                onClick={() => handleRANSelect("ueransim")}
              >
                <div className="text-left">
                  <div className="mb-6 flex items-center">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-full mr-4 ${
                        selectedRAN === "ueransim"
                          ? "bg-blue-500 text-white"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                      }`}
                    >
                      <RadioIcon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      UERANSIM
                    </h3>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Description:
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      An open-source 5G UE and RAN simulator implementing both
                      gNodeB and UE stacks. It mirrors a full Layer-1 to Layer-3
                      5G connection.
                    </p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Key Benefits:
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2"></div>
                        Complete 5G protocol stack from RRC through NGAP
                      </li>
                      <li className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2"></div>
                        Real-world testing scenarios for registration, attach, PDU sessions, handovers
                      </li>
                      <li className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2"></div>
                        Fully customizable C and C++ codebase—modify your RAN behavior
                      </li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      How to Use:
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Your backend handles container orchestration to bring up both the gNodeB
                      and UE containers. They'll automatically register to
                      your OAI 5GC, allowing you to exercise attach, session
                      setup, and data traffic.
                    </p>
                  </div>
                </div>

                {selectedRAN === "ueransim" && (
                  <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-white">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div>
            </div>

            {/* Proceed Button */}
            {selectedRAN && (
              <div className="text-center">
                <button
                  onClick={handleProceed}
                  className="group inline-flex items-center rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary/90 hover:shadow-xl hover:-translate-y-1"
                >
                  Start 5G Core with {selectedRAN.toUpperCase()}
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
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
