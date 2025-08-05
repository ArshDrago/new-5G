"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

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
  const [progress, setProgress] = useState(0);
  const [currentFact, setCurrentFact] = useState(
    didYouKnowFacts[Math.floor(Math.random() * didYouKnowFacts.length)]
  );
  const [factKey, setFactKey] = useState(0);

  useEffect(() => {
    // Change fact every 4 seconds
    const factTimer = setInterval(() => {
      const randomFact = didYouKnowFacts[Math.floor(Math.random() * didYouKnowFacts.length)];
      if (randomFact !== currentFact) {
        setCurrentFact(randomFact);
        setFactKey(prev => prev + 1);
      } else {
        const newIndex = (didYouKnowFacts.indexOf(currentFact) + 1) % didYouKnowFacts.length;
        setCurrentFact(didYouKnowFacts[newIndex]);
        setFactKey(prev => prev + 1);
      }
    }, 4000);

    // Simple progress bar
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          clearInterval(factTimer);
          setTimeout(() => {
            router.push("/ran-config");
          }, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 80);

    return () => {
      clearInterval(factTimer);
      clearInterval(progressTimer);
    };
  }, [router, currentFact]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center p-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Simple 5G Logo */}
        <div className="mb-8">
          <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
            <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-lg">
              5G
            </div>
          </div>
        </div>

        {/* Simple Title */}
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          5G Knowledge Hub
        </h1>
        
        {/* Simple loading text */}
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          Getting things ready...
        </p>
        
        {/* Progress bar */}
        <div className="w-96 max-w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mx-auto mb-12">
          <div 
            className="bg-blue-600 h-3 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Knowledge Section with Facts */}
        <div className="max-w-4xl mx-auto">
          <div className="p-8 bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Did You Know?
              </h3>
            </div>
            <div
              key={factKey}
              className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg"
            >
              <p>{currentFact}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
