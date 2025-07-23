"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const setupSteps = [
  { message: "Initializing 5G core network...", duration: 1500 },
  { message: "Configuring network slices...", duration: 1200 },
  { message: "Setting up UERANSIM environment...", duration: 1000 },
  { message: "Preparing RFsim components...", duration: 800 },
  { message: "Launching simulation dashboard...", duration: 1000 },
];

export default function SetupPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let stepTimer: NodeJS.Timeout;
    let progressTimer: NodeJS.Timeout;

    const runSetupStep = (stepIndex: number) => {
      if (stepIndex >= setupSteps.length) {
        // All steps complete, redirect to dashboard
        setTimeout(() => {
          router.push("/ran-config");
        }, 500);
        return;
      }

      const step = setupSteps[stepIndex];
      setCurrentStep(stepIndex);

      // Animate progress for this step
      const progressIncrement = 100 / setupSteps.length;
      const startProgress = stepIndex * progressIncrement;
      const endProgress = (stepIndex + 1) * progressIncrement;

      let currentProgress = startProgress;
      const progressStep = (endProgress - startProgress) / (step.duration / 50);

      progressTimer = setInterval(() => {
        currentProgress += progressStep;
        if (currentProgress >= endProgress) {
          currentProgress = endProgress;
          clearInterval(progressTimer);
        }
        setProgress(currentProgress);
      }, 50);

      // Move to next step
      stepTimer = setTimeout(() => {
        runSetupStep(stepIndex + 1);
      }, step.duration);
    };

    runSetupStep(0);

    return () => {
      clearTimeout(stepTimer);
      clearInterval(progressTimer);
    };
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-1 via-white to-blue-light-5 dark:from-dark dark:via-dark-2 dark:to-dark-3 flex items-center justify-center">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -right-4 h-72 w-72 rounded-full bg-primary/5 dark:bg-primary/20 blur-3xl"></div>
        <div className="absolute top-1/3 -left-8 h-64 w-64 rounded-full bg-blue-light-4/30 dark:bg-blue-light-4/30 blur-2xl"></div>
        <div className="absolute bottom-1/4 right-1/3 h-48 w-48 rounded-full bg-green-light-6/40 dark:bg-green-light-6/30 blur-xl"></div>
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
        {/* Main Logo/Icon */}
        <div className="mb-8">
          <div className="mx-auto w-24 h-24 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mb-6">
            <svg
              className="w-12 h-12 text-primary animate-pulse"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <h1 className="text-heading-4 font-bold text-dark dark:text-white mb-4">
            Setting Up Your 5G Environment
          </h1>
          <p className="text-dark-5 dark:text-gray-4 text-lg">
            Preparing your virtual 5G network simulation workspace
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-gray-3 dark:bg-dark-3 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-blue-light-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            >
              <div className="h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
            </div>
          </div>
          <div className="mt-2 text-sm text-dark-4 dark:text-gray-5">
            {Math.round(progress)}% Complete
          </div>
        </div>

        {/* Current Step */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            <p className="text-dark dark:text-white font-medium text-lg">
              {setupSteps[currentStep]?.message || "Finalizing setup..."}
            </p>
          </div>
        </div>

        {/* Setup Steps Indicator */}
        <div className="flex justify-center space-x-2">
          {setupSteps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index <= currentStep
                  ? "bg-primary scale-110"
                  : "bg-gray-3 dark:bg-dark-4"
              }`}
            />
          ))}
        </div>

        {/* Fun Facts */}
        <div className="mt-12 p-6 bg-white/80 dark:bg-dark-2/80 backdrop-blur-sm rounded-xl border border-gray-3 dark:border-dark-3">
          <h3 className="text-sm font-semibold text-dark dark:text-white mb-2 uppercase tracking-wider">
            Did you know?
          </h3>
          <p className="text-sm text-dark-5 dark:text-gray-4 leading-relaxed">
            5G Standalone architecture enables ultra-low latency of less than
            1ms, making it perfect for applications like autonomous vehicles and
            real-time IoT systems.
          </p>
        </div>
      </div>

      {/* Custom styles for shimmer animation */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}
