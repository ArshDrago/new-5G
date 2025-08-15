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
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-blue-600 rounded-lg p-8 text-white">
            <div className="flex items-center gap-4 mb-4">
              <RadioIcon className="h-8 w-8" />
              <h1 className="text-3xl font-bold">RAN Configuration</h1>
            </div>
            <p className="text-blue-100 text-lg">
              Select your Radio Access Network implementation
            </p>
          </div>

          {/* RAN Selection Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {/* UERANSIM Option */}
              <div
                className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                  selectedRAN === "ueransim"
                    ? "border-primary bg-primary/5"
                    : "bg-gray-50 dark:bg-gray-900 border-gray-300 dark:border-gray-600 hover:border-primary/50"
                }`}
                onClick={() => handleRANSelect("ueransim")}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    UERANSIM
                  </h3>
                  <div
                    className={`w-5 h-5 rounded-full border-2 ${
                      selectedRAN === "ueransim"
                        ? "border-primary bg-primary"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedRAN === "ueransim" && (
                      <div className="w-full h-full rounded-full bg-white scale-50"></div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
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

                  <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      How to Use:
                    </h4>
                    <ol className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                      <li>1. Configure gNodeB and UE parameters</li>
                      <li>2. Launch gNodeB process</li>
                      <li>3. Start UE simulation</li>
                      <li>4. Monitor connection and data flow</li>
                    </ol>
                  </div>
                </div>

                {selectedRAN === "ueransim" && (
                  <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-green-700 dark:text-green-300 text-sm">
                      ✓ Selected for deployment
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              {/* RFSIM Option */}
              <div
                className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                  selectedRAN === "rfsim"
                    ? "border-primary bg-primary/5"
                    : "bg-gray-50 dark:bg-gray-900 border-gray-300 dark:border-gray-600 hover:border-primary/50"
                }`}
                onClick={() => handleRANSelect("rfsim")}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    RF Simulator
                  </h3>
                  <div
                    className={`w-5 h-5 rounded-full border-2 ${
                      selectedRAN === "rfsim"
                        ? "border-primary bg-primary"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedRAN === "rfsim" && (
                      <div className="w-full h-full rounded-full bg-white scale-50"></div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      A software-based RF simulator for OpenAirInterface that
                      enables testing without actual radio hardware. Perfect for
                      development and testing scenarios.
                    </p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Key Benefits:
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></div>
                        No physical RF hardware required
                      </li>
                      <li className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></div>
                        Realistic channel modeling and RF impairments
                      </li>
                      <li className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></div>
                        Integrated with OpenAirInterface gNB and UE
                      </li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      How to Use:
                    </h4>
                    <ol className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                      <li>1. Configure simulation parameters</li>
                      <li>2. Start RF simulation environment</li>
                      <li>3. Launch gNB with RF simulator</li>
                      <li>4. Connect UE through simulated RF channel</li>
                    </ol>
                  </div>
                </div>

                {selectedRAN === "rfsim" && (
                  <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-green-700 dark:text-green-300 text-sm">
                      ✓ Selected for deployment
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Proceed Button */}
          {selectedRAN && (
            <div className="flex justify-end">
              <button
                onClick={handleProceed}
                className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                Configure {selectedRAN === "rfsim" ? "RF Simulator" : "UERANSIM"}
                <svg
                  className="w-4 h-4"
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
    </DashboardLayout>
  );
}
