"use client";

import { useState } from "react";
import GetStartedButton from "@/components/GetStartedButton";
import SignupModal from "@/components/SignupModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-screen bg-gradient-to-br from-gray-1 via-white to-blue-light-5 dark:from-[#020d1a] dark:via-dark-2 dark:to-dark-3">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-4 -right-4 h-72 w-72 rounded-full bg-primary/5 dark:bg-primary/10 blur-3xl"></div>
          <div className="absolute top-1/3 -left-8 h-64 w-64 rounded-full bg-blue-light-4/30 dark:bg-blue-light-4/20 blur-2xl"></div>
          <div className="absolute bottom-1/4 right-1/3 h-48 w-48 rounded-full bg-green-light-6/40 dark:bg-green-light-6/20 blur-xl"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="mb-8 inline-flex items-center rounded-full bg-primary/10 dark:bg-primary/20 px-6 py-2 text-sm font-medium text-primary ring-1 ring-primary/20">
              <svg
                className="mr-2 h-4 w-4"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                  clipRule="evenodd"
                />
              </svg>
              5G Standalone Core Solutions
            </div>

            {/* Main Title */}
            <h1 className="mb-6 text-heading-1 font-bold leading-tight text-dark dark:text-white lg:text-[72px] lg:leading-[84px]">
              <span className="bg-gradient-to-r from-primary via-blue-DEFAULT to-green-DEFAULT bg-clip-text text-transparent">
                5G SA Core
              </span>
              <br />& Network Slicing
            </h1>

            <p className="mb-12 max-w-3xl text-body-2xlg leading-relaxed text-dark-5 dark:text-dark-6 lg:text-xl lg:leading-8 text-center mx-auto">
  Revolutionizing telecommunications with cutting-edge 5G Standalone
  Core technology and advanced network slicing solutions. We enable
  operators to deploy flexible, scalable, and efficient 5G networks
  that deliver differentiated services for diverse use cases.
            </p>

            {/* Feature highlights */}
            <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-xl bg-white/80 dark:bg-dark-2/80 p-6 shadow-card backdrop-blur-sm">
                <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-dark dark:text-white">
                  5G SA Core
                </h3>
                <p className="text-sm text-dark-5 dark:text-dark-6">
                  Cloud-native, service-based architecture for next-gen networks
                </p>
              </div>

              <div className="rounded-xl bg-white/80 dark:bg-dark-2/80 p-6 shadow-card backdrop-blur-sm">
                <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-green-light-6 text-green-DEFAULT">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-dark dark:text-white">
                  Network Slicing
                </h3>
                <p className="text-sm text-dark-5 dark:text-dark-6">
                  Isolated virtual networks for diverse service requirements
                </p>
              </div>

              <div className="rounded-xl bg-white/80 dark:bg-dark-2/80 p-6 shadow-card backdrop-blur-sm">
                <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-light-5 text-blue-DEFAULT">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-dark dark:text-white">
                  Enterprise Security
                </h3>
                <p className="text-sm text-dark-5 dark:text-dark-6">
                  Advanced security with zero-trust architecture
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <GetStartedButton onClick={() => setIsModalOpen(true)} />
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </div>

      {/* Signup Modal */}
      <SignupModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
