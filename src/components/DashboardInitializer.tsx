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
    duration: 700,
  },
  {
    id: 2,
    title: "Loading Core Components",
    description: "Initializing 5G network modules",
    duration: 950,
  },
  {
    id: 3,
    title: "Setting up Simulation Environment",
    description: "Preparing UERANSIM and RFsim",
    duration: 800,
  },
  {
    id: 4,
    title: "Configuring Network Slices",
    description: "Establishing network slice configurations",
    duration: 700,
  },
  {
    id: 5,
    title: "Ready",
    description: "Dashboard is ready for simulation",
    duration: 400,
  },
];

// Extensive 5G knowledge facts for dashboard initialization
const dashboardFacts = [
  "5G networks can intelligently manage network resources using AI and machine learning for optimal performance.",
  "The 5G Radio Access Network (RAN) can be disaggregated into Central Unit (CU), Distributed Unit (DU), and Radio Unit (RU) for flexible deployment.",
  "Open RAN initiatives are making 5G networks more interoperable by standardizing interfaces between different vendors' equipment.",
  "5G supports both licensed and unlicensed spectrum usage through technologies like 5G-U (5G-Unlicensed) and LAA (License Assisted Access).",
  "Network slicing in 5G can be dynamically created, modified, and deleted based on real-time demand and business requirements.",
  "The 5G core uses microservices architecture, allowing individual network functions to be scaled independently based on load.",
  "5G Private Networks enable enterprises to have their own dedicated 5G infrastructure for enhanced security and control.",
  "Cooperative communication in 5G allows multiple base stations to work together to serve a single device, improving coverage and reliability.",
  "5G supports both outdoor macro cells and indoor small cells for comprehensive coverage in urban environments.",
  "The 5G New Radio supports advanced interference management techniques like coordinated multi-point transmission (CoMP).",
  "5G enables network function chaining, where data flows through a sequence of virtual network functions based on service requirements.",
  "Machine Type Communication (MTC) in 5G is optimized for IoT devices with features like power saving modes and extended coverage.",
  "5G supports end-to-end network slicing from device to application, ensuring consistent service quality across the entire path.",
  "The 5G Session Management Function (SMF) can establish multiple Protocol Data Unit (PDU) sessions for different applications on the same device.",
  "5G implements advanced security features including 5G-AKA authentication and 256-bit encryption for data protection.",
  "Network analytics in 5G provide real-time insights into network performance, user behavior, and service quality metrics.",
  "5G supports network healing capabilities that can automatically detect and resolve network issues without human intervention.",
  "The 5G User Plane Function (UPF) can be deployed at multiple locations to optimize data routing and reduce latency.",
  "5G implements Quality of Service (QoS) flows that can guarantee specific performance characteristics for different applications.",
  "Cloud-native 5G deployments enable rapid scaling and efficient resource utilization through containerization and orchestration.",
  "5G supports network sharing arrangements where multiple operators can share the same physical infrastructure while maintaining separate services.",
  "The 5G Policy Control Function (PCF) enables dynamic policy enforcement based on user location, time of day, and application requirements.",
  "5G networks can implement zero-touch provisioning, automatically configuring new network elements without manual intervention.",
  "Edge computing integration with 5G enables ultra-low latency applications like real-time gaming and augmented reality.",
  "5G supports both centralized and distributed deployment models for radio access networks based on coverage and capacity requirements."
];

export function DashboardInitializer({
  onComplete,
}: DashboardInitializerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [currentFact, setCurrentFact] = useState(
    dashboardFacts[Math.floor(Math.random() * dashboardFacts.length)]
  );
  const [factKey, setFactKey] = useState(0);

  useEffect(() => {
    if (currentStep >= initSteps.length) {
      setTimeout(onComplete, 200);
      return;
    }

    const step = initSteps[currentStep];

    // Change fact every 3.5 seconds with smooth transition
    const factTimer = setInterval(() => {
      const randomFact = dashboardFacts[Math.floor(Math.random() * dashboardFacts.length)];
      if (randomFact !== currentFact) {
        setCurrentFact(randomFact);
        setFactKey(prev => prev + 1);
      } else {
        const newIndex = (dashboardFacts.indexOf(currentFact) + 1) % dashboardFacts.length;
        setCurrentFact(dashboardFacts[newIndex]);
        setFactKey(prev => prev + 1);
      }
    }, 3500);

    // Move to next step
    const stepTimer = setTimeout(() => {
      setCompletedSteps(prev => [...prev, step.id]);
      setCurrentStep((prev) => prev + 1);
    }, step.duration);

    return () => {
      clearTimeout(stepTimer);
      clearInterval(factTimer);
    };
  }, [currentStep, onComplete, currentFact]);

  const currentStepData = initSteps[Math.min(currentStep, initSteps.length - 1)];

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-1 via-white to-blue-light-5 dark:from-dark dark:via-dark-2 dark:to-dark-3 z-50 overflow-hidden">
      {/* Dynamic Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute -top-4 -right-4 h-72 w-72 rounded-full bg-primary/10 dark:bg-primary/20 blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 -left-8 h-64 w-64 rounded-full bg-blue-light-4/20 dark:bg-blue-light-4/30 blur-2xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute bottom-1/4 right-1/3 h-48 w-48 rounded-full bg-green-light-6/30 dark:bg-green-light-6/20 blur-xl animate-pulse" style={{ animationDelay: "2s" }}></div>
        
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/60 rounded-full animate-ping" style={{ animationDelay: "0.5s" }}></div>
        <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-green-DEFAULT/60 rounded-full animate-ping" style={{ animationDelay: "1.5s" }}></div>
        <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-blue-DEFAULT/60 rounded-full animate-ping" style={{ animationDelay: "2.5s" }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-4xl text-center">
          {/* Enhanced 5G Logo Animation */}
          <div className="mb-8">
            <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
              {/* Multi-layered rotating rings */}
              <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-spin" style={{ animationDuration: "4s" }}></div>
              <div className="absolute inset-2 rounded-full border-3 border-blue-DEFAULT/30 animate-spin" style={{ animationDuration: "3s", animationDirection: "reverse" }}></div>
              <div className="absolute inset-4 rounded-full border-2 border-green-DEFAULT/40 animate-spin" style={{ animationDuration: "5s" }}></div>
              
              {/* Central logo with gradient */}
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary via-blue-DEFAULT to-primary text-white font-bold text-xl shadow-2xl">
                5G
              </div>
              
              {/* Pulsing glow effects */}
              <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" style={{ animationDelay: "0s" }}></div>
              <div className="absolute inset-2 rounded-full bg-blue-DEFAULT/15 animate-ping" style={{ animationDelay: "1s" }}></div>
            </div>
          </div>

          {/* Title Section */}
          <div className="mb-12">
            <h1 className="mb-3 text-heading-3 font-bold text-dark dark:text-white">
              Dashboard Initialization
            </h1>
            <p className="text-lg text-dark-4 dark:text-gray-1 max-w-2xl mx-auto">
              Preparing your 5G simulation dashboard and network management interface
            </p>
          </div>

          {/* Modern Step Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-10">
            {initSteps.map((step, index) => {
              const isCompleted = completedSteps.includes(step.id);
              const isActive = currentStep === index;
              
              return (
                <div
                  key={step.id}
                  className={`relative p-4 rounded-xl backdrop-blur-sm border-2 transition-all duration-500 transform ${
                    isCompleted
                      ? "bg-green-50/80 dark:bg-green-900/20 border-green-DEFAULT scale-105 shadow-lg shadow-green-DEFAULT/25"
                      : isActive
                      ? "bg-primary/10 dark:bg-primary/20 border-primary scale-110 shadow-xl shadow-primary/30"
                      : "bg-white/50 dark:bg-dark-2/50 border-gray-3 dark:border-dark-3 scale-95"
                  }`}
                >
                  {/* Step Icon */}
                  <div className="mb-3 flex justify-center">
                    {isCompleted ? (
                      <div className="w-8 h-8 bg-green-DEFAULT rounded-full flex items-center justify-center animate-bounce">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    ) : isActive ? (
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <div className="w-4 h-4 bg-white rounded-full animate-pulse"></div>
                      </div>
                    ) : (
                      <div className="w-8 h-8 bg-gray-3 dark:bg-dark-4 rounded-full flex items-center justify-center">
                        <div className="w-3 h-3 bg-gray-5 dark:bg-gray-6 rounded-full"></div>
                      </div>
                    )}
                  </div>
                  
                  {/* Step Title */}
                  <h3 className={`font-semibold text-xs mb-2 transition-colors ${
                    isCompleted
                      ? "text-green-DEFAULT"
                      : isActive
                      ? "text-primary dark:text-primary"
                      : "text-dark-4 dark:text-gray-5"
                  }`}>
                    {step.title}
                  </h3>
                  
                  {/* Step Description */}
                  <p className={`text-xs transition-colors ${
                    isCompleted
                      ? "text-green-DEFAULT/80"
                      : isActive
                      ? "text-dark dark:text-white"
                      : "text-dark-5 dark:text-gray-6"
                  }`}>
                    {step.description}
                  </p>
                  
                  {/* Active pulse indicator */}
                  {isActive && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-ping"></div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Current Status */}
          <div className="mb-8">
            <div className="inline-flex items-center space-x-3 px-6 py-4 bg-white/80 dark:bg-dark-2/80 backdrop-blur-sm rounded-full border border-primary/20 dark:border-primary/30 shadow-lg">
              <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
              <p className="text-dark dark:text-white font-medium">
                {currentStep < initSteps.length 
                  ? currentStepData.description 
                  : "Dashboard ready! Loading interface..."
                }
              </p>
            </div>
          </div>

          {/* System Status Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            {[
              { label: "Core Network", icon: "🌐", delay: "0s" },
              { label: "RAN Simulator", icon: "📡", delay: "0.5s" },
              { label: "UE Simulator", icon: "📱", delay: "1s" },
              { label: "Network Slices", icon: "🔀", delay: "1.5s" }
            ].map((item, index) => (
              <div
                key={item.label}
                className="flex flex-col items-center p-3 bg-white/60 dark:bg-dark-2/60 backdrop-blur-sm rounded-lg border border-gray-3 dark:border-dark-3"
              >
                <div 
                  className="text-xl mb-1 animate-pulse"
                  style={{ animationDelay: item.delay }}
                >
                  {item.icon}
                </div>
                <div className="flex items-center space-x-1">
                  <div 
                    className="w-2 h-2 bg-green-DEFAULT rounded-full animate-pulse"
                    style={{ animationDelay: item.delay }}
                  ></div>
                  <span className="text-xs font-medium text-dark-5 dark:text-gray-4">{item.label}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced Knowledge Section */}
          <div className="max-w-3xl mx-auto">
            <div className="p-6 bg-gradient-to-r from-white/80 to-primary/5 dark:from-dark-2/80 dark:to-primary/10 backdrop-blur-sm rounded-2xl border border-primary/20 dark:border-primary/30 shadow-xl">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-dark dark:text-white">
                  5G Technical Insights
                </h3>
              </div>
              <div 
                key={factKey}
                className="text-dark-5 dark:text-gray-4 leading-relaxed animate-in fade-in duration-500"
              >
                <p className="text-sm md:text-base">{currentFact}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
