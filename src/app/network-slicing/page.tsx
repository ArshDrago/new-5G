"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DashboardLayout } from "@/components/Layouts/DashboardLayout";
import ThemedDropdown from "@/components/ThemedDropdown";

export default function NetworkSlicingPage() {
  const [selectedSlice, setSelectedSlice] = useState("embb");
  const [sliceStatus, setSliceStatus] = useState<"idle" | "configuring" | "active">("idle");

  const sliceTypes = [
    { value: "embb", label: "eMBB - Enhanced Mobile Broadband" },
    { value: "urllc", label: "URLLC - Ultra-Reliable Low Latency" },
    { value: "mmtc", label: "mMTC - Massive Machine Type Communications" },
  ];

  const configureSlice = () => {
    setSliceStatus("configuring");
    setTimeout(() => {
      setSliceStatus("active");
    }, 2000);
  };

  const resetSlice = () => {
    setSliceStatus("idle");
  };

  return (
    <DashboardLayout>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-blue-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Network Slicing Configuration
                </h1>
                <p className="text-blue-100 mt-2">
                  Configure and manage 5G network slices for different service types
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-lg font-medium transition-all duration-300 ${
                    sliceStatus === "active"
                      ? "bg-green-600 text-white"
                      : sliceStatus === "configuring"
                        ? "bg-yellow-600 text-white"
                        : "bg-gray-600 text-white"
                  }`}
                >
                  <div
                    className={`h-3 w-3 rounded-full transition-all duration-300 ${
                      sliceStatus === "active"
                        ? "bg-green-300 animate-pulse"
                        : sliceStatus === "configuring"
                          ? "bg-yellow-300 animate-pulse"
                          : "bg-gray-300"
                    }`}
                  ></div>
                  {sliceStatus === "active"
                    ? "Active"
                    : sliceStatus === "configuring"
                      ? "Configuring..."
                      : "Idle"}
                </div>

                {sliceStatus === "idle" && (
                  <button
                    onClick={configureSlice}
                    className="inline-flex items-center rounded-lg bg-green-600 hover:bg-green-700 px-6 py-3 text-lg font-semibold text-white transition-all duration-300"
                  >
                    Configure Slice
                  </button>
                )}

                {sliceStatus === "active" && (
                  <button
                    onClick={resetSlice}
                    className="inline-flex items-center rounded-lg bg-red-600 hover:bg-red-700 px-6 py-3 text-lg font-semibold text-white transition-all duration-300"
                  >
                    Reset Slice
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Network Slice Configuration Card */}
          <Card className="bg-white dark:bg-gray-800 shadow-sm border border-gray-300 dark:border-gray-600">
            <CardContent className="p-6 space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Network Slice Configuration
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Slice Type Selection */}
                  <div>
                    <ThemedDropdown
                      label="Slice Type"
                      selected={selectedSlice}
                      onChange={setSelectedSlice}
                      options={sliceTypes}
                    />
                  </div>

                  {/* Slice Parameters */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        SST (Slice/Service Type)
                      </label>
                      <input
                        type="text"
                        value={selectedSlice === "embb" ? "1" : selectedSlice === "urllc" ? "2" : "3"}
                        readOnly
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        SD (Slice Differentiator)
                      </label>
                      <input
                        type="text"
                        value="0x000001"
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Slice Information */}
                {sliceStatus === "active" && (
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <h5 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-2">
                      Active Network Slice
                    </h5>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-green-700 dark:text-green-300">Type:</span>
                        <span className="ml-2 text-green-600 dark:text-green-400">
                          {sliceTypes.find(s => s.value === selectedSlice)?.label}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-green-700 dark:text-green-300">Status:</span>
                        <span className="ml-2 text-green-600 dark:text-green-400">Operational</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Slice Characteristics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white dark:bg-gray-800 shadow-sm border border-gray-300 dark:border-gray-600">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  eMBB Characteristics
                </h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li>• High data rates (1+ Gbps)</li>
                  <li>• Moderate latency (&lt;20ms)</li>
                  <li>• Best effort reliability</li>
                  <li>• Use cases: Video streaming, VR/AR</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-gray-800 shadow-sm border border-gray-300 dark:border-gray-600">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  URLLC Characteristics
                </h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li>• Ultra-low latency (&lt;1ms)</li>
                  <li>• High reliability (99.999%)</li>
                  <li>• Moderate data rates</li>
                  <li>• Use cases: Autonomous vehicles, Industry 4.0</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-gray-800 shadow-sm border border-gray-300 dark:border-gray-600">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  mMTC Characteristics
                </h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li>• Low data rates (&lt;1 Mbps)</li>
                  <li>• Massive connectivity (1M+ devices/km²)</li>
                  <li>• Low power consumption</li>
                  <li>• Use cases: IoT sensors, Smart cities</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
