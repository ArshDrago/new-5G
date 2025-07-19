"use client";

import { useEffect, useState } from "react";

interface DashboardInitializerProps {
  onComplete: () => void;
}

const initSteps = [
  {
    id: 1,
    title: "Authenticating",
    description: "Verifying your credentials",
    duration: 800,
  },
  {
    id: 2,
    title: "Loading Core Components",
    description: "Initializing 5G network modules",
    duration: 1200,
  },
  {
    id: 3,
    title: "Setting up Simulation Environment",
    description: "Preparing UERANSIM and RFsim",
    duration: 1000,
  },
  {
    id: 4,
    title: "Configuring Network Slices",
    description: "Establishing network slice configurations",
    duration: 900,
  },
  {
    id: 5,
    title: "Ready",
    description: "Dashboard is ready for simulation",
    duration: 500,
  },
];

export function DashboardInitializer({
  onComplete,
}: DashboardInitializerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (currentStep >= initSteps.length) {
      setTimeout(onComplete, 300);
      return;
    }

    const step = initSteps[currentStep];
    const progressIncrement = 100 / initSteps.length;

    // Animate progress bar
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const newProgress =
          currentStep * progressIncrement + (prev % progressIncrement) + 2;
        if (newProgress >= (currentStep + 1) * progressIncrement) {
          clearInterval(progressTimer);
          return (currentStep + 1) * progressIncrement;
        }
        return newProgress;
      });
    }, step.duration / 50);

    // Move to next step
    const stepTimer = setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
      clearInterval(progressTimer);
    }, step.duration);

    return () => {
      clearTimeout(stepTimer);
      clearInterval(progressTimer);
    };
  }, [currentStep, onComplete]);

  const currentStepData =
    initSteps[Math.min(currentStep, initSteps.length - 1)];

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-1 via-white to-blue-light-5 dark:from-dark dark:via-dark-2 dark:to-dark-3 z-50">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -right-4 h-72 w-72 rounded-full bg-primary/10 dark:bg-primary/20 blur-3xl animate-pulse"></div>
        <div
          className="absolute top-1/3 -left-8 h-64 w-64 rounded-full bg-blue-light-4/20 dark:bg-blue-light-4/30 blur-2xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-1/4 right-1/3 h-48 w-48 rounded-full bg-green-light-6/30 dark:bg-green-light-6/20 blur-xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-lg text-center">
          {/* 5G Logo Animation */}
          <div className="mb-8">
            <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
              {/* Rotating rings */}
              <div
                className="absolute inset-0 rounded-full border-4 border-primary/20 animate-spin"
                style={{ animationDuration: "3s" }}
              ></div>
              <div
                className="absolute inset-2 rounded-full border-3 border-blue-DEFAULT/30 animate-spin"
                style={{
                  animationDuration: "2s",
                  animationDirection: "reverse",
                }}
              ></div>
              <div
                className="absolute inset-4 rounded-full border-2 border-green-DEFAULT/40 animate-spin"
                style={{ animationDuration: "4s" }}
              ></div>

              {/* Center logo */}
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-blue-DEFAULT text-white font-bold text-xl shadow-lg">
                5G
              </div>

              {/* Pulsing effect */}
              <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></div>
            </div>
          </div>

          {/* Title */}
          <div className="mb-8">
            <h1 className="mb-3 text-heading-3 font-bold text-dark dark:text-white">
              Setting Up Your Dashboard
            </h1>
            <p className="text-lg text-dark-4 dark:text-gray-1">
              Preparing your 5G simulation environment
            </p>
          </div>

          {/* Progress Section */}
          <div className="mb-8">
            {/* Progress Bar */}
            <div className="mb-6">
              <div className="mb-2 flex justify-between text-sm text-dark-5 dark:text-dark-6">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-3 w-full rounded-full bg-stroke dark:bg-dark-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-blue-DEFAULT rounded-full transition-all duration-300 ease-out relative overflow-hidden"
                  style={{ width: `${progress}%` }}
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Current Step Info */}
            <div className="rounded-xl bg-white/80 dark:bg-dark-2/80 backdrop-blur-sm p-6 shadow-card border border-primary/20 dark:border-primary/30">
              <div className="flex items-center gap-4">
                {/* Step Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 dark:bg-primary/20">
                  {currentStep < initSteps.length - 1 ? (
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                  ) : (
                    <svg
                      className="h-6 w-6 text-green-DEFAULT"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>

                {/* Step Content */}
                <div className="text-left flex-1">
                  <h3 className="font-semibold text-dark dark:text-white mb-1">
                    {currentStepData.title}
                  </h3>
                  <p className="text-sm text-dark-4 dark:text-gray-1">
                    {currentStepData.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step Indicators */}
          <div className="flex justify-center gap-2">
            {initSteps.map((step, index) => (
              <div
                key={step.id}
                className={`h-2 w-8 rounded-full transition-all duration-300 ${
                  index < currentStep
                    ? "bg-green-DEFAULT"
                    : index === currentStep
                      ? "bg-primary animate-pulse"
                      : "bg-stroke dark:bg-dark-3"
                }`}
              />
            ))}
          </div>

          {/* Technical Details (for authenticity) */}
          <div className="mt-8 text-xs text-dark-5 dark:text-dark-6 space-y-1">
            <div className="flex justify-center gap-4">
              <span className="flex items-center gap-1">
                <div className="h-1 w-1 bg-green-DEFAULT rounded-full animate-pulse"></div>
                Core Network: Online
              </span>
              <span className="flex items-center gap-1">
                <div
                  className="h-1 w-1 bg-blue-DEFAULT rounded-full animate-pulse"
                  style={{ animationDelay: "0.5s" }}
                ></div>
                RAN Simulator: Ready
              </span>
            </div>
            <div className="flex justify-center gap-4">
              <span className="flex items-center gap-1">
                <div
                  className="h-1 w-1 bg-primary rounded-full animate-pulse"
                  style={{ animationDelay: "1s" }}
                ></div>
                UE Simulator: Standby
              </span>
              <span className="flex items-center gap-1">
                <div
                  className="h-1 w-1 bg-orange-light-DEFAULT rounded-full animate-pulse"
                  style={{ animationDelay: "1.5s" }}
                ></div>
                Network Slices: Configured
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
