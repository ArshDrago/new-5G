"use client";

import { useState, useEffect } from "react";
import { ChevronDownIcon, ChevronRightIcon, ArrowRightIcon, CheckCircleIcon, PlayIcon, WifiIcon, ServerIcon, RadioIcon, NetworkIcon, MonitorIcon } from "lucide-react";
import Link from "next/link";
import { ThemeToggleSwitch } from "@/components/Layouts/header/theme-toggle";

// Tooltip component
function Tooltip({ children, content }: { children: React.ReactNode; content: string }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg z-10 whitespace-nowrap max-w-xs">
          {content}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
        </div>
      )}
    </div>
  );
}

// Animated Counter Component
function AnimatedCounter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [target, duration]);

  return <span>{count}</span>;
}

// FAQ Accordion Item
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
      <button
        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-medium">{question}</span>
        {isOpen ? (
          <ChevronDownIcon className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronRightIcon className="w-5 h-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-6 pb-4 text-gray-600 dark:text-gray-300">
          {answer}
        </div>
      )}
    </div>
  );
}

// Animated Feature Card
export default function HomePage() {
  const handleGetStarted = () => {
    // Add navigation logic here if needed
  };

  return (
    <div className="page-scroll">
      {/* Simple Theme Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggleSwitch />
      </div>

      {/* Full-Screen Hero Section */}
      <section className="page-snap relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-black dark:from-black dark:via-gray-900 dark:to-blue-900">
        {/* Animated Network Background */}
        <div className="absolute inset-0 overflow-hidden">
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Static Network Pattern - no random values to avoid hydration issues */}
            {Array.from({ length: 50 }).map((_, i) => (
              <line
                key={i}
                x1={`${(i * 17) % 100}%`}
                y1={`${(i * 23) % 100}%`}
                x2={`${(i * 31) % 100}%`}
                y2={`${(i * 37) % 100}%`}
                stroke="rgba(59, 130, 246, 0.3)"
                strokeWidth="1"
                filter="url(#glow)"
                className="animate-pulse"
                style={{ animationDelay: `${(i % 3)}s`, animationDuration: `${2 + (i % 3)}s` }}
              />
            ))}

            {/* Network Nodes */}
            {Array.from({ length: 30 }).map((_, i) => (
              <circle
                key={i}
                cx={`${(i * 13) % 100}%`}
                cy={`${(i * 19) % 100}%`}
                r={2 + (i % 3)}
                fill="rgba(59, 130, 246, 0.6)"
                filter="url(#glow)"
                className="animate-pulse"
                style={{ animationDelay: `${(i % 2)}s` }}
              />
            ))}
          </svg>

          {/* Floating Particles */}
          <div className="absolute inset-0">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-30 animate-float"
                style={{
                  left: `${(i * 29) % 100}%`,
                  top: `${(i * 41) % 100}%`,
                  animationDelay: `${(i % 5)}s`,
                  animationDuration: `${3 + (i % 4)}s`
                }}
              />
            ))}
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold leading-tight">
              <span className="block text-white mb-4">5G</span>
              <span className="block">
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent animate-pulse">
                  Network
                </span>
              </span>
              <span className="block text-white text-4xl md:text-5xl lg:text-6xl mt-4">Simulator</span>
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-blue-200 mb-6 font-light">
            Experience 5G technology through hands-on simulation
          </p>

          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Build, test, and explore 5G networks in a simulated environment
          </p>

          <div className="flex flex-col items-center space-y-4">
            <Link
              href="/setup"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-12 py-6 rounded-full font-semibold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-blue-500/25"
            >
              <PlayIcon className="w-6 h-6" />
              Start the 5G Lab
              <ArrowRightIcon className="w-6 h-6" />
            </Link>
            
            <button
              onClick={() => {
                document.getElementById('learn-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-transparent border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-3 rounded-full font-medium transition-all duration-300"
            >
              Learn About 5G
              <ChevronDownIcon className="w-5 h-5" />
            </button>
            
            <p className="text-sm text-gray-400 mt-2">No installation required • 10 minute setup</p>
          </div>
        </div>
      </section>

      {/* What is 5G and Global Shift */}
      <section id="learn-section" className="page-snap py-20 bg-gradient-to-br from-indigo-50 via-white to-blue-50 dark:from-gray-800 dark:via-gray-900 dark:to-blue-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-8">
              The <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">5G Revolution</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Understanding why 5G is reshaping our digital world and why every industry is racing to adopt it
            </p>
          </div>

          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  What Makes 5G Different?
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mt-1">
                      <span className="text-blue-600 dark:text-blue-300 font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Ultra-Low Latency</h4>
                      <p className="text-gray-600 dark:text-gray-300">1ms response time enables real-time applications like autonomous vehicles and remote surgery</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mt-1">
                      <span className="text-green-600 dark:text-green-300 font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Massive Connectivity</h4>
                      <p className="text-gray-600 dark:text-gray-300">Support for 1 million devices per square kilometer, perfect for IoT and smart cities</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mt-1">
                      <span className="text-purple-600 dark:text-purple-300 font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Enhanced Speeds</h4>
                      <p className="text-gray-600 dark:text-gray-300">Up to 20Gbps download speeds - download 4K movies in seconds</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
                  <h4 className="text-2xl font-bold mb-6">Global 5G Adoption</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Commercial Networks</span>
                      <span className="font-bold">200+ Countries</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-white h-2 rounded-full" style={{width: '85%'}}></div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>5G Devices Shipped</span>
                      <span className="font-bold">500M+ Units</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-white h-2 rounded-full" style={{width: '70%'}}></div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Enterprise Adoption</span>
                      <span className="font-bold">60% Growth</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-white h-2 rounded-full" style={{width: '60%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                Industries Being Transformed
              </h3>
              <div className="grid md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🏥</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Healthcare</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Remote surgery & diagnostics</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🚗</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Automotive</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Autonomous vehicles</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🏭</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Manufacturing</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Industry 4.0 & automation</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🎮</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Entertainment</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">AR/VR & cloud gaming</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is 5G Standalone */}
      <section className="page-snap flex items-center justify-center py-20 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                What is <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">5G Standalone?</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                5G Standalone is a complete, independent 5G network architecture that doesn&apos;t rely on any legacy infrastructure
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Pure 5G Architecture
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                      <ServerIcon className="w-4 h-4 text-blue-600 dark:text-blue-300" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Native 5G Core Network</h4>
                      <p className="text-gray-600 dark:text-gray-300">Built from the ground up with Service-Based Architecture (SBA) and cloud-native functions</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                      <RadioIcon className="w-4 h-4 text-green-600 dark:text-green-300" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">New Radio Interface</h4>
                      <p className="text-gray-600 dark:text-gray-300">Direct 5G NR communication between devices and base stations without 4G dependencies</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                      <NetworkIcon className="w-4 h-4 text-purple-600 dark:text-purple-300" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Advanced Features Unlocked</h4>
                      <p className="text-gray-600 dark:text-gray-300">Network slicing, edge computing, and ultra-low latency applications become possible</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white">
                  <h4 className="text-2xl font-bold mb-6">Key Capabilities</h4>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold">1ms</div>
                      <div className="text-sm opacity-90">Latency</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">20Gbps</div>
                      <div className="text-sm opacity-90">Peak Speed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">1M</div>
                      <div className="text-sm opacity-90">Devices/km²</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">100x</div>
                      <div className="text-sm opacity-90">Energy Efficient</div>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full opacity-80 animate-bounce"></div>
                <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-pink-400 rounded-full opacity-60 animate-pulse"></div>
              </div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center space-x-2 bg-white dark:bg-gray-800 rounded-full px-6 py-3 border border-gray-200 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-300">Ready to see the difference?</span>
                <span className="text-blue-600 dark:text-blue-400">↓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why 5G SA Matters - Enhanced Visual Section */}
      <section id="why-5g-sa" className="page-snap flex items-center justify-center py-12 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Why 5G Standalone Changes Everything
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              The architectural difference that unlocks true 5G potential
            </p>
          </div>

          {/* Streamlined Comparison */}
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 mb-12">

              {/* NSA (Old Way) */}
              <div className="bg-gradient-to-br from-yellow-light-4 to-orange-light-DEFAULT dark:from-yellow-dark/20 dark:to-orange-dark/20 rounded-2xl p-6 border border-stroke dark:border-stroke-dark">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-yellow-light-4 dark:bg-yellow-dark/30 rounded-full flex items-center justify-center mx-auto mb-3">
                    <WifiIcon className="w-8 h-8 text-yellow-DEFAULT dark:text-yellow-dark" />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary-DEFAULT dark:text-text-primary-dark mb-1">NSA (4G-Anchored)</h3>
                  <p className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">The Transitional Approach</p>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-yellow-DEFAULT rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">Relies on 4G EPC for control plane functions</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-DEFAULT rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">Limited access to advanced 5G features</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-yellow-light-DEFAULT rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">Faster deployment using existing infrastructure</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-light-DEFAULT rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">Cannot support network slicing fully</span>
                  </div>
                </div>

                <div className="p-3 bg-yellow-light-4 dark:bg-yellow-dark/20 rounded-lg">
                  <p className="text-xs text-text-primary-DEFAULT dark:text-text-primary-dark font-medium">
                    Still dependent on legacy 4G infrastructure
                  </p>
                </div>
              </div>

              {/* SA (New Way) */}
              <div className="bg-gradient-to-br from-green-light-6 to-green-light-7 dark:from-green-dark/20 dark:to-blue-dark/20 rounded-2xl p-6 border border-stroke dark:border-stroke-dark">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-green-light-5 dark:bg-green-dark/30 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse">
                    <NetworkIcon className="w-8 h-8 text-green-DEFAULT dark:text-green-dark" />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary-DEFAULT dark:text-text-primary-dark mb-1">SA (Pure 5G)</h3>
                  <p className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">The Future is Here</p>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircleIcon className="w-4 h-4 text-green-DEFAULT" />
                    <span className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">Cloud-native 5G Core</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircleIcon className="w-4 h-4 text-green-DEFAULT" />
                    <span className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">Full 5G feature set</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircleIcon className="w-4 h-4 text-green-DEFAULT" />
                    <span className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">Ultra-low latency</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircleIcon className="w-4 h-4 text-green-DEFAULT" />
                    <span className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">Network slicing ready</span>
                  </div>
                </div>

                <div className="p-3 bg-green-light-5 dark:bg-green-dark/20 rounded-lg">
                  <p className="text-xs text-text-primary-DEFAULT dark:text-text-primary-dark font-medium">
                    Unlocks the true potential of 5G technology
                  </p>
                </div>
              </div>
            </div>

            {/* Performance Stats */}
            <div className="bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-6">5G SA Performance Advantages</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold mb-2">
                    <AnimatedCounter target={1} />ms
                  </div>
                  <p className="text-blue-100">Ultra-low latency</p>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">
                    <AnimatedCounter target={20} />Gbps
                  </div>
                  <p className="text-blue-100">Peak data rates</p>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">
                    <AnimatedCounter target={100} />x
                  </div>
                  <p className="text-blue-100">More devices per km²</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5G Components Explained */}
      <section className="page-snap flex items-center justify-center py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              5G SA Building Blocks
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              The essential components that make 5G Standalone architecture possible
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200 dark:border-gray-700 group transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ServerIcon className="w-8 h-8 text-blue-600 dark:text-blue-300" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                <Tooltip content="Access and Mobility Management Function / Session Management Function / User Plane Function">
                  <span className="border-b border-dotted border-gray-400 cursor-help">
                    5G Core (AMF / SMF / UPF)
                  </span>
                </Tooltip>
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                The brain, session manager and data anchor of 5G SA.
              </p>
              <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>Authentication & mobility</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>Session management</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>Data packet routing</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200 dark:border-gray-700 group transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <RadioIcon className="w-8 h-8 text-green-600 dark:text-green-300" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                <Tooltip content="next-Generation NodeB - Radio tower with pure 5G New Radio interface">
                  <span className="border-b border-dotted border-gray-400 cursor-help">
                    gNodeB (gNB)
                  </span>
                </Tooltip>
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Radio tower that talks pure 5G NR to the core—no LTE anchor.
              </p>
              <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                <li className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>5G New Radio interface</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>Massive MIMO support</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>Beamforming capabilities</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200 dark:border-gray-700 group transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MonitorIcon className="w-8 h-8 text-purple-600 dark:text-purple-300" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">User Equipment (UE)</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Your device connecting to the 5G network with advanced capabilities.
              </p>
              <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                <li className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>5G NR support</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>Multi-band connectivity</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>Advanced antenna systems</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Your 5G SA Journey - Simplified */}
      <section id="journey" className="page-snap py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Your 5G SA Journey
          </h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  step: "Install Tools",
                  description: "Set up your development environment and connect to your 5G backend services.",
                  time: "~2 min",
                  icon: "🛠️"
                },
                {
                  step: "Deploy Core",
                  description: "Launch the cloud-native 5G core network functions for complete SA architecture.",
                  time: "~3 min",
                  icon: "🚀"
                },
                {
                  step: "Attach gNB",
                  description: "Connect a virtual gNodeB to establish the radio access network connection.",
                  time: "~1 min",
                  icon: "📡"
                },
                {
                  step: "Register UE",
                  description: "Register User Equipment to connect devices to your 5G network seamlessly.",
                  time: "~1 min",
                  icon: "📱"
                },
                {
                  step: "Configure Network",
                  description: "Set up network parameters and QoS policies for optimal performance.",
                  time: "~2 min",
                  icon: "⚙️"
                },
                {
                  step: "Test & Monitor",
                  description: "Generate traffic and monitor network performance to verify everything works.",
                  time: "~1 min",
                  icon: "📊"
                }
              ].map((station, index) => (
                <div key={index} className="relative">
                  {/* Station */}
                  <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="text-center mb-4">
                      <div className="text-4xl mb-3">{station.icon}</div>
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm mx-auto">
                        {index + 1}
                      </div>
                    </div>
                    <h3 className="font-bold text-lg mb-3 text-center text-gray-900 dark:text-white">
                      {station.step}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 text-center">
                      {station.description}
                    </p>
                    <div className="text-center">
                      <span className="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm font-medium">
                        {station.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            

          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="page-snap flex items-center justify-center bg-gradient-to-br from-primary via-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-8">
              Ready to Experience
              <span className="block bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                5G SA?
              </span>
            </h2>

            <p className="text-xl md:text-2xl mb-12 opacity-90 leading-relaxed">
              Jump into the interactive environment and start building your own 5G Standalone network.
              No hardware, no complexity – just pure innovation.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl mb-3">⚡</div>
                <h3 className="font-semibold mb-2">Instant Setup</h3>
                <p className="text-sm opacity-80">Backend-connected deployment</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl mb-3">🎯</div>
                <h3 className="font-semibold mb-2">Real 5G Core</h3>
                <p className="text-sm opacity-80">Production-grade network functions</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl mb-3">🔬</div>
                <h3 className="font-semibold mb-2">Full Control</h3>
                <p className="text-sm opacity-80">Experiment with configurations</p>
              </div>
            </div>

            <div className="space-y-6">
              <Link
                href="/setup"
                className="inline-flex items-center gap-3 bg-white text-primary hover:bg-gray-100 px-12 py-6 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                <PlayIcon className="w-6 h-6" />
                Start Your 5G Lab
                <ArrowRightIcon className="w-6 h-6" />
              </Link>

              <div className="flex items-center justify-center space-x-8 text-sm opacity-75">
                <div className="flex items-center space-x-2">
                  <CheckCircleIcon className="w-4 h-4" />
                  <span>Free & Open Source</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircleIcon className="w-4 h-4" />
                  <span>No Registration Required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircleIcon className="w-4 h-4" />
                  <span>Setup in 10 minutes</span>
                </div>
              </div>
            </div>

            {/* What you'll build preview */}
            <div className="mt-16 bg-white/5 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">What You&apos;ll Build</h3>
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center">
                    <ServerIcon className="w-5 h-5 mr-2" />
                    5G Core Network Functions
                  </h4>
                  <ul className="text-sm opacity-80 space-y-1">
                    <li>• AMF - Access & Mobility Management</li>
                    <li>• SMF - Session Management</li>
                    <li>• UPF - User Plane Function</li>
                    <li>• NRF - Network Repository Function</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 flex items-center">
                    <RadioIcon className="w-5 h-5 mr-2" />
                    Radio Access Network
                  </h4>
                  <ul className="text-sm opacity-80 space-y-1">
                    <li>• gNodeB (Base Station) Emulator</li>
                    <li>• UE (User Equipment) Simulator</li>
                    <li>• UERANSIM or RFsim Integration</li>
                    <li>• Real-time Performance Monitoring</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced FAQs */}
      <section className="page-snap py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            <FAQItem
              question="What exactly is 5G Standalone (SA)?"
              answer="5G Standalone is a complete 5G network architecture that doesn&apos;t rely on 4G infrastructure. Unlike Non-Standalone (NSA) networks that use 4G for control functions, SA uses a pure 5G core and radio access network, enabling all advanced 5G features like ultra-low latency, network slicing, and massive IoT connectivity."
            />
            <FAQItem
              question="Why should I care about 5G SA vs regular 5G?"
              answer="Most early 5G deployments are NSA, which means they&apos;re still limited by 4G infrastructure. 5G SA unlocks the true potential: 1ms latency for real-time applications, network slicing for different service types, edge computing integration, and support for millions of IoT devices. It&apos;s the difference between &apos;faster 4G&apos; and &apos;revolutionary networking&apos;."
            />
            <FAQItem
              question="What's AMF, SMF, and UPF? Why do I need to know?"
              answer="These are the core components of 5G SA: AMF (Access and Mobility Management) handles device authentication and movement between cells, SMF (Session Management) manages data sessions and policies, and UPF (User Plane Function) routes your actual data. Think of AMF as the bouncer, SMF as the traffic director, and UPF as the highway. Understanding these helps you troubleshoot and optimize your 5G network."
            />
            <FAQItem
              question="Can I really run this on my computer?"
              answer="This frontend interfaces with your separate 5G backend repository. The backend handles network simulation and core operations. You need at least 8GB RAM on your backend server. The simulation uses software-based radio (no physical antennas needed) and creates a complete 5G network virtually. It's perfect for learning, development, and testing without expensive hardware."
            />
            <FAQItem
              question="What's the difference between UERANSIM and RFsim?"
              answer="Both simulate 5G devices, but with different focuses: UERANSIM is lightweight and perfect for protocol testing and learning - it simulates the signaling without radio complexities. RFsim adds realistic radio channel modeling and is better for testing radio-aware features. Start with UERANSIM for learning, graduate to RFsim for advanced radio testing."
            />
            <FAQItem
              question="What is network slicing and why does it matter?"
              answer="Network slicing lets you create multiple virtual networks on the same physical infrastructure, each optimized for different needs. Imagine having separate 'lanes' for different traffic: one ultra-fast lane for VR gaming, one ultra-reliable lane for autonomous cars, and one efficient lane for IoT sensors. Each slice gets its own performance guarantees and security policies."
            />
            <FAQItem
              question="How is this different from setting up a regular network?"
              answer="Traditional networks treat all traffic the same and rely on best-effort delivery. 5G SA networks are service-aware and policy-driven. You can guarantee specific latency, bandwidth, and reliability for different applications. Plus, everything is cloud-native and API-driven, so you can automate and scale dynamically."
            />
            <FAQItem
              question="What can I actually do with this setup?"
              answer="You can: deploy a complete 5G core, connect virtual devices, test different network configurations, simulate real-world scenarios like device handovers, monitor network performance in real-time, experiment with QoS policies, and understand how 5G works end-to-end. It's like having your own private 5G lab!"
            />
            <FAQItem
              question="Is this just for telecom engineers?"
              answer="Not at all! While telecom engineers love this, it's valuable for: software developers building 5G-aware applications, IoT developers testing device connectivity, cloud architects designing edge solutions, security professionals understanding 5G threats, students learning networking, and anyone curious about how modern networks actually work."
            />
            <FAQItem
              question="What's next after I get this running?"
              answer="Once you have the basic setup, you can: experiment with different network topologies, integrate with cloud platforms, develop custom applications using 5G APIs, test edge computing scenarios, simulate network failures and recovery, contribute to open-source 5G projects, or even start planning real 5G deployments!"
            />
            <FAQItem
              question="How does this compare to cloud-based 5G simulators?"
              answer="Local setup gives you complete control and transparency - you can see exactly how everything works, modify configurations freely, and don't need internet connectivity. Cloud simulators are convenient but often hide implementation details and have usage limits. This setup is perfect for deep learning and experimentation."
            />
            <FAQItem
              question="Can I break anything by experimenting?"
              answer="The beauty of backend simulation is that you can experiment freely! Everything runs in isolated environments, so you can't damage your host system. Made a mistake? Just restart the services. Want to try different configurations? Spin up multiple environments. It's a safe sandbox for learning and testing."
            />
          </div>
        </div>
      </section>

    </div>
  );
}
