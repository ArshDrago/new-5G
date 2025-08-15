"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Tiered 5G learning facts - from beginner to expert
const beginnerFacts = [
  "5G is the 5th generation of mobile networks - think of it as super-fast internet for your phone! 📱",
  "5G can download a full movie in just 10 seconds, compared to 10 minutes on 4G. That's 60 times faster! ⚡",
  "5G will power self-driving cars by letting them 'talk' to each other instantly, preventing accidents. 🚗",
  "Your smartwatch, car, and even your refrigerator can connect to 5G networks. Welcome to the Internet of Things! 🏠",
  "5G is so fast it can respond in less than 1 millisecond - that's 50 times faster than blinking your eye! 👁️",
  "With 5G, you can control robots from anywhere in the world in real-time. The future is here! 🤖",
  "5G networks can handle 100 times more devices in the same area compared to 4G. No more slow internet in crowded places! 👥",
  "Virtual reality games and apps work seamlessly on 5G without any lag or delays. ✨",
];

const intermediateFacts = [
  "5G uses three different frequency bands: low (long range), mid (balanced), and high (super fast but short range). 📡",
  "Network slicing lets one 5G tower serve different needs - like emergency services, entertainment, and IoT devices - simultaneously. 🍰",
  "5G base stations are much smaller than 4G towers and can be installed on streetlights and buildings for better coverage. 🏙️",
  "Edge computing brings data processing closer to you, reducing delay from 50ms in 4G to under 1ms in 5G. ⚡",
  "5G uses advanced antenna arrays that can focus signals directly at your device, like a flashlight beam instead of a light bulb. 🔦",
  "The 5G core network runs on cloud technology, making it flexible and easy to update with new features. ☁️",
  "5G can support up to 1 million connected devices per square kilometer - perfect for smart cities. 🌆",
  "Beamforming technology in 5G tracks your device and directs the signal specifically to you, improving connection quality. 📍",
];

const expertFacts = [
  "5G Standalone architecture enables ultra-low latency of less than 1ms through cloud-native Service-Based Architecture (SBA). 🔧",
  "The 5G New Radio (NR) interface supports both FDD and TDD modes with carrier aggregation up to 16 component carriers. 📊",
  "Enhanced Mobile Broadband (eMBB), Ultra-Reliable Low Latency Communication (URLLC), and Massive IoT (mIoT) are the three main 5G use cases. 🎯",
  "Network Function Virtualization (NFV) allows 5G network functions to run as software on standard hardware instead of dedicated appliances. 💻",
  "5G's Control and User Plane Separation (CUPS) enables independent scaling of control and data processing functions. ⚖️",
  "The 5G authentication framework includes 5G-AKA and EAP-AKA' protocols with enhanced security compared to previous generations. 🔐",
  "Software-Defined Networking (SDN) enables programmable network control and dynamic resource allocation in 5G networks. 🛠️",
  "Multi-access Edge Computing (MEC) brings cloud capabilities to the network edge for real-time AR/VR applications. 🎮",
];

const allFacts = [...beginnerFacts, ...intermediateFacts, ...expertFacts];

export default function SetupPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [currentFact, setCurrentFact] = useState(
    allFacts[Math.floor(Math.random() * allFacts.length)]
  );
  const [factKey, setFactKey] = useState(0);

  useEffect(() => {
    // Change fact every 4 seconds
    const factTimer = setInterval(() => {
      const randomFact = allFacts[Math.floor(Math.random() * allFacts.length)];
      if (randomFact !== currentFact) {
        setCurrentFact(randomFact);
        setFactKey(prev => prev + 1);
      } else {
        const newIndex = (allFacts.indexOf(currentFact) + 1) % allFacts.length;
        setCurrentFact(allFacts[newIndex]);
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
            router.push("/sharedCore");
          }, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    return () => {
      clearInterval(factTimer);
      clearInterval(progressTimer);
    };
  }, [router, currentFact]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-blue-900 dark:to-gray-900 flex items-center justify-center p-6">
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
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
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Starting Your <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">5G Journey</span>
        </h1>
        
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          While we prepare your virtual 5G lab, enjoy these fascinating insights about 5G technology!
        </p>
        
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
          <div className="p-8 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-blue-900 backdrop-blur-lg rounded-2xl border border-blue-200 dark:border-gray-700 shadow-xl">
            <div className="flex items-center justify-center mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg transform rotate-3">
                <span className="text-2xl">💡</span>
              </div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Did You Know?
              </h3>
            </div>
            <div
              key={factKey}
              className="text-gray-800 dark:text-gray-200 leading-relaxed text-xl text-center font-medium"
              style={{
                animation: `fadeIn 0.5s ease-in-out`
              }}
            >
              <p className="mb-4">{currentFact}</p>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {progress < 25 && "🌟 Learning the basics..."}
                {progress >= 25 && progress < 50 && "🚀 Getting more technical..."}
                {progress >= 50 && progress < 75 && "🔧 Expert-level insights..."}
                {progress >= 75 && "🎯 Almost ready for your 5G lab!"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
