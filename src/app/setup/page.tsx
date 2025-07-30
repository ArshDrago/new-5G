"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const setupSteps = [
  { 
    id: "auth",
    title: "Authentication", 
    message: "Securing your connection...", 
    duration: 1100,
    icon: "🔐"
  },
  { 
    id: "core",
    title: "Core Network", 
    message: "Initializing 5G core components...", 
    duration: 800,
    icon: "🌐"
  },
  { 
    id: "ueransim",
    title: "UERANSIM", 
    message: "Setting up user equipment simulator...", 
    duration: 700,
    icon: "📱"
  },
  { 
    id: "rfsim",
    title: "RF Simulator", 
    message: "Preparing radio frequency simulation...", 
    duration: 550,
    icon: "📡"
  },
  { 
    id: "slicing",
    title: "Network Slicing", 
    message: "Configuring virtual network slices...", 
    duration: 700,
    icon: "🔀"
  },
];

// Extensive 5G knowledge facts
const didYouKnowFacts = [
  "5G Standalone architecture enables ultra-low latency of less than 1ms, making it perfect for applications like autonomous vehicles and real-time IoT systems.",
  "Network slicing allows a single 5G network to be divided into multiple virtual networks, each optimized for specific use cases like IoT, autonomous driving, or enhanced mobile broadband.",
  "5G can support up to 1 million devices per square kilometer, compared to 4G's 100,000 devices - a 10x improvement in device density.",
  "The theoretical peak speed of 5G can reach up to 20 Gbps downlink and 10 Gbps uplink, though real-world speeds are typically much lower.",
  "5G uses three spectrum bands: low-band (sub-1GHz), mid-band (1-6GHz), and high-band millimeter wave (24-100GHz) for different coverage and speed characteristics.",
  "Beamforming in 5G uses massive MIMO (Multiple-Input Multiple-Output) antennas to focus radio signals directly at devices, improving efficiency and reducing interference.",
  "Edge computing with 5G brings data processing closer to users, reducing latency from 50ms in 4G to potentially under 1ms.",
  "5G networks are designed to be 90% more energy efficient per bit compared to 4G networks despite handling much more data.",
  "The 5G Core (5GC) is cloud-native and uses Service-Based Architecture (SBA), making it more flexible and scalable than previous generations.",
  "Network Function Virtualization (NFV) in 5G allows network functions to run as software on standard hardware instead of dedicated appliances.",
  "5G's Enhanced Mobile Broadband (eMBB) slice is optimized for high-speed data, while Ultra-Reliable Low Latency Communication (URLLC) slice focuses on mission-critical applications.",
  "Massive IoT (mIoT) slice in 5G is designed to handle billions of low-power, low-data-rate devices with extended battery life up to 10 years.",
  "5G uses advanced modulation schemes like 256-QAM and higher, allowing more data to be transmitted in the same spectrum compared to 4G.",
  "The 5G New Radio (NR) interface supports both Frequency Division Duplex (FDD) and Time Division Duplex (TDD) modes for flexible spectrum usage.",
  "Carrier aggregation in 5G can combine up to 16 component carriers across different frequency bands to increase data rates.",
  "5G introduces the concept of 'network slicing' where each slice can have its own security policies, quality of service, and performance characteristics.",
  "The 5G Service Management and Orchestration (SMO) framework enables automated network operations and zero-touch provisioning.",
  "5G's Control and User Plane Separation (CUPS) allows independent scaling of control and data processing functions.",
  "Dual connectivity in 5G allows devices to simultaneously connect to both 4G and 5G networks for improved reliability and performance.",
  "5G supports both Non-Standalone (NSA) mode that relies on 4G core and Standalone (SA) mode with dedicated 5G core infrastructure.",
  "The 5G positioning system can achieve sub-meter accuracy, enabling precise location services for autonomous vehicles and industrial automation.",
  "5G's network slicing can guarantee specific Service Level Agreements (SLAs) for different applications running on the same physical infrastructure.",
  "Multi-access Edge Computing (MEC) in 5G brings cloud capabilities to the network edge, enabling real-time processing for AR/VR applications.",
  "5G uses advanced antenna technologies like beamforming, beam tracking, and beam switching to optimize signal quality and coverage.",
  "The 5G core supports both IPv4 and IPv6, with enhanced support for IoT devices that require unique IP addresses.",
  "5G's Network Exposure Function (NEF) allows third-party applications to securely access network capabilities and information.",
  "Software-Defined Networking (SDN) in 5G enables programmable network control and dynamic resource allocation based on demand.",
  "5G supports device-to-device (D2D) communication, allowing devices to communicate directly without going through the base station.",
  "The 5G authentication framework includes enhanced security features like 5G-AKA and EAP-AKA' protocols for improved protection.",
  "5G networks can achieve 99.999% availability (5.26 minutes downtime per year) for critical applications through redundancy and self-healing capabilities."
];

export default function SetupPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [currentFact, setCurrentFact] = useState(
    didYouKnowFacts[Math.floor(Math.random() * didYouKnowFacts.length)]
  );
  const [factKey, setFactKey] = useState(0);

  useEffect(() => {
    let stepTimer: NodeJS.Timeout;
    let factTimer: NodeJS.Timeout;

    // Change fact every 4 seconds with smooth transition
    const changeFact = () => {
      const randomFact = didYouKnowFacts[Math.floor(Math.random() * didYouKnowFacts.length)];
      if (randomFact !== currentFact) {
        setCurrentFact(randomFact);
        setFactKey(prev => prev + 1);
      } else {
        const newIndex = (didYouKnowFacts.indexOf(currentFact) + 1) % didYouKnowFacts.length;
        setCurrentFact(didYouKnowFacts[newIndex]);
        setFactKey(prev => prev + 1);
      }
    };

    factTimer = setInterval(changeFact, 4000);

    const runSetupStep = (stepIndex: number) => {
      if (stepIndex >= setupSteps.length) {
        // All steps complete, redirect to dashboard
        clearInterval(factTimer);
        setTimeout(() => {
          router.push("/ran-config");
        }, 500);
        return;
      }

      const step = setupSteps[stepIndex];
      setCurrentStep(stepIndex);

      // Move to next step
      stepTimer = setTimeout(() => {
        setCompletedSteps(prev => [...prev, step.id]);
        runSetupStep(stepIndex + 1);
      }, step.duration);
    };

    runSetupStep(0);

    return () => {
      clearTimeout(stepTimer);
      clearInterval(factTimer);
    };
  }, [router, currentFact]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-1 via-white to-blue-light-5 dark:from-dark dark:via-dark-2 dark:to-dark-3 flex items-center justify-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute -top-10 -right-10 h-80 w-80 rounded-full bg-primary/10 dark:bg-primary/20 blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-10 h-64 w-64 rounded-full bg-blue-light-4/20 dark:bg-blue-light-4/30 blur-2xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute bottom-10 right-1/3 h-48 w-48 rounded-full bg-green-light-6/30 dark:bg-green-light-6/20 blur-xl animate-pulse" style={{ animationDelay: "2s" }}></div>
        
        {/* Floating Network Nodes */}
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary/40 rounded-full animate-ping" style={{ animationDelay: "0.5s" }}></div>
        <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-green-DEFAULT/40 rounded-full animate-ping" style={{ animationDelay: "1.5s" }}></div>
        <div className="absolute top-1/2 left-3/4 w-2 h-2 bg-blue-DEFAULT/40 rounded-full animate-ping" style={{ animationDelay: "2.5s" }}></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Main Header */}
        <div className="text-center mb-12">
          <div className="relative mb-8">
            {/* Central 5G Logo with Orbiting Elements */}
            <div className="relative mx-auto w-32 h-32 flex items-center justify-center">
              {/* Orbiting rings */}
              <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-spin" style={{ animationDuration: "4s" }}></div>
              <div className="absolute inset-4 border-3 border-blue-DEFAULT/30 rounded-full animate-spin" style={{ animationDuration: "3s", animationDirection: "reverse" }}></div>
              <div className="absolute inset-8 border-2 border-green-DEFAULT/40 rounded-full animate-spin" style={{ animationDuration: "5s" }}></div>
              
              {/* Central logo */}
              <div className="relative z-10 w-20 h-20 bg-gradient-to-br from-primary to-blue-DEFAULT rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-2xl">
                5G
              </div>
              
              {/* Pulsing glow */}
              <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
            </div>
          </div>
          
          <h1 className="text-heading-3 font-bold text-dark dark:text-white mb-4">
            Initializing 5G Network Environment
          </h1>
          <p className="text-lg text-dark-4 dark:text-gray-1 max-w-2xl mx-auto">
            Setting up your virtual 5G testbed with advanced network simulation capabilities
          </p>
        </div>

        {/* Modern Step Display */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
          {setupSteps.map((step, index) => {
            const isCompleted = completedSteps.includes(step.id);
            const isActive = currentStep === index;
            const isPending = index > currentStep;

            return (
              <div
                key={step.id}
                className={`relative p-6 rounded-2xl backdrop-blur-sm border-2 transition-all duration-500 ${
                  isCompleted
                    ? "bg-green-50/80 dark:bg-green-900/20 border-green-DEFAULT scale-105"
                    : isActive
                    ? "bg-primary/10 dark:bg-primary/20 border-primary scale-110 shadow-lg shadow-primary/25"
                    : "bg-white/60 dark:bg-dark-2/60 border-gray-3 dark:border-dark-3"
                }`}
              >
                {/* Step Icon */}
                <div className={`text-3xl mb-3 transition-all duration-300 ${
                  isActive ? "animate-bounce" : ""
                }`}>
                  {isCompleted ? "✅" : isActive ? step.icon : "⏳"}
                </div>
                
                {/* Step Title */}
                <h3 className={`font-semibold text-sm mb-2 transition-colors ${
                  isCompleted
                    ? "text-green-DEFAULT"
                    : isActive
                    ? "text-primary dark:text-primary"
                    : "text-dark-4 dark:text-gray-4"
                }`}>
                  {step.title}
                </h3>
                
                {/* Status Indicator */}
                <div className={`w-full h-1 rounded-full transition-all duration-300 ${
                  isCompleted
                    ? "bg-green-DEFAULT"
                    : isActive
                    ? "bg-primary animate-pulse"
                    : "bg-gray-3 dark:bg-dark-4"
                }`}></div>
                
                {/* Active indicator */}
                {isActive && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full animate-ping"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Current Activity */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-3 px-6 py-3 bg-white/80 dark:bg-dark-2/80 backdrop-blur-sm rounded-full border border-primary/20 dark:border-primary/30">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            <p className="text-dark dark:text-white font-medium">
              {currentStep < setupSteps.length 
                ? setupSteps[currentStep].message 
                : "Environment ready! Redirecting..."
              }
            </p>
          </div>
        </div>

        {/* Network Status Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Core Network", status: "online", delay: "0s" },
            { label: "RAN Simulator", status: "ready", delay: "0.5s" },
            { label: "UE Simulator", status: "standby", delay: "1s" },
            { label: "Network Slices", status: "configured", delay: "1.5s" }
          ].map((item, index) => (
            <div
              key={item.label}
              className="flex items-center justify-center space-x-2 p-3 bg-white/60 dark:bg-dark-2/60 backdrop-blur-sm rounded-lg border border-gray-3 dark:border-dark-3"
            >
              <div 
                className="w-2 h-2 bg-green-DEFAULT rounded-full animate-pulse"
                style={{ animationDelay: item.delay }}
              ></div>
              <span className="text-xs font-medium text-dark-5 dark:text-gray-4">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Enhanced Knowledge Section */}
        <div className="max-w-3xl mx-auto">
          <div className="p-6 bg-gradient-to-r from-white/80 to-blue-light-6/20 dark:from-dark-2/80 dark:to-primary/10 backdrop-blur-sm rounded-2xl border border-primary/20 dark:border-primary/30 shadow-lg">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mr-3">
                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-dark dark:text-white">
                5G Knowledge Hub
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

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
