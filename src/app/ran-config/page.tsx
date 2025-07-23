"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/Layouts/DashboardLayout";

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
      <div className="bg-gray-1 dark:bg-[#020d1a] p-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <h1 className="mb-4 text-heading-3 font-bold text-dark dark:text-white">
              RAN Configuration
            </h1>
            <p className="text-body-2xlg text-dark-5 dark:text-dark-6">
              Select the Radio Access Network (RAN) type for your 5G setup
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* RFSIM Option */}
            <div
              className={`relative cursor-pointer rounded-2xl border-2 p-8 transition-all duration-200 hover:shadow-lg ${
                selectedRAN === "rfsim"
                  ? "border-primary bg-primary/5 dark:bg-primary/10 shadow-md"
                  : "border-gray-3 dark:border-stroke-dark bg-white dark:bg-dark-2 hover:border-primary/30"
              }`}
              onClick={() => handleRANSelect("rfsim")}
            >
              <div className="text-left">
                <div className="mb-6 flex items-center">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full mr-4 ${
                      selectedRAN === "rfsim"
                        ? "bg-primary text-white"
                        : "bg-gray-2 dark:bg-dark-3 text-dark-4 dark:text-dark-6"
                    }`}
                  >
                    <svg
                      className="h-8 w-8"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
                      />
                    </svg>
                  </div>
                  <h3 className="text-heading-6 font-bold text-dark dark:text-white">
                    RF Simulator (RFSIM)
                  </h3>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-dark dark:text-white mb-3">
                    Description:
                  </h4>
                  <p className="text-dark-5 dark:text-dark-6 mb-4">
                    Software-based RF simulation that lets you test without any
                    physical hardware.
                  </p>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-dark dark:text-white mb-3">
                    Key Benefits:
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start text-sm text-dark-5 dark:text-dark-6">
                      <svg
                        className="mr-2 h-4 w-4 text-green-DEFAULT mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      No need for expensive radio units or antennas
                    </li>
                    <li className="flex items-start text-sm text-dark-5 dark:text-dark-6">
                      <svg
                        className="mr-2 h-4 w-4 text-green-DEFAULT mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Rapid setup and teardown ideal for CI/CD pipelines
                    </li>
                    <li className="flex items-start text-sm text-dark-5 dark:text-dark-6">
                      <svg
                        className="mr-2 h-4 w-4 text-green-DEFAULT mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Perfect for early development, debugging, and automated
                      testing
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-1 dark:bg-dark-3 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-dark dark:text-white mb-2">
                    How to Use (in brief):
                  </h4>
                  <p className="text-sm text-dark-5 dark:text-dark-6">
                    You&apos;ll launch a Docker container with your RFSIM
                    configuration file mounted. This spins up a fully
                    virtualized radio environment that your 5GC can register
                    against.
                  </p>
                </div>
              </div>

              {selectedRAN === "rfsim" && (
                <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                  <svg
                    className="h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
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
              className={`relative cursor-pointer rounded-2xl border-2 p-8 transition-all duration-200 hover:shadow-lg ${
                selectedRAN === "ueransim"
                  ? "border-primary bg-primary/5 dark:bg-primary/10 shadow-md"
                  : "border-gray-3 dark:border-stroke-dark bg-white dark:bg-dark-2 hover:border-primary/30"
              }`}
              onClick={() => handleRANSelect("ueransim")}
            >
              <div className="text-left">
                <div className="mb-6 flex items-center">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full mr-4 ${
                      selectedRAN === "ueransim"
                        ? "bg-primary text-white"
                        : "bg-gray-2 dark:bg-dark-3 text-dark-4 dark:text-dark-6"
                    }`}
                  >
                    <svg
                      className="h-8 w-8"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-heading-6 font-bold text-dark dark:text-white">
                    UERANSIM
                  </h3>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-dark dark:text-white mb-3">
                    Description:
                  </h4>
                  <p className="text-dark-5 dark:text-dark-6 mb-4">
                    An open-source 5G UE and RAN simulator implementing both
                    gNodeB and UE stacks. It mirrors a full Layer-1 to Layer-3
                    5G connection.
                  </p>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-dark dark:text-white mb-3">
                    Key Benefits:
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start text-sm text-dark-5 dark:text-dark-6">
                      <svg
                        className="mr-2 h-4 w-4 text-green-DEFAULT mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Complete 5G protocol stack from RRC through NGAP
                    </li>
                    <li className="flex items-start text-sm text-dark-5 dark:text-dark-6">
                      <svg
                        className="mr-2 h-4 w-4 text-green-DEFAULT mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Real-world testing scenarios for registration, attach, PDU
                      sessions, handovers
                    </li>
                    <li className="flex items-start text-sm text-dark-5 dark:text-dark-6">
                      <svg
                        className="mr-2 h-4 w-4 text-green-DEFAULT mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Fully customizable C and C++ codebase—modify your RAN
                      behavior
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-1 dark:bg-dark-3 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-dark dark:text-white mb-2">
                    How to Use (in brief):
                  </h4>
                  <p className="text-sm text-dark-5 dark:text-dark-6">
                    Using Docker Compose, you&apos;ll bring up both the gNodeB
                    and UE containers. They&apos;ll automatically register to
                    your OAI 5GC, allowing you to exercise attach, session
                    setup, and data traffic.
                  </p>
                </div>
              </div>

              {selectedRAN === "ueransim" && (
                <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                  <svg
                    className="h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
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
                className="group inline-flex items-center rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-1"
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
    </DashboardLayout>
  );
}
