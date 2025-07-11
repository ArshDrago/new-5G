"use client";

import { useState, useEffect } from "react";
import GetStartedButton from "@/components/GetStartedButton";
import SignupModal from "@/components/SignupModal";
import { ThemeToggleSwitch } from "@/components/Layouts/header/theme-toggle";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-screen bg-gradient-to-br from-gray-1 via-white to-blue-light-5 dark:from-dark dark:via-dark-2 dark:to-dark-3">
        {/* Theme Toggle - Fixed Position */}
        <div className="absolute top-6 right-6 z-50">
          <ThemeToggleSwitch />
        </div>

        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-4 -right-4 h-72 w-72 rounded-full bg-primary/5 dark:bg-primary/20 blur-3xl"></div>
          <div className="absolute top-1/3 -left-8 h-64 w-64 rounded-full bg-blue-light-4/30 dark:bg-blue-light-4/30 blur-2xl"></div>
          <div className="absolute bottom-1/4 right-1/3 h-48 w-48 rounded-full bg-green-light-6/40 dark:bg-green-light-6/30 blur-xl"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            {/* Main Title */}
            <h1 className="mb-6 text-heading-1 font-bold leading-tight text-dark dark:text-white lg:text-[72px] lg:leading-[84px]">
              <span className="bg-gradient-to-r from-primary via-blue-DEFAULT to-green-DEFAULT bg-clip-text text-transparent">
                5G SA Core
              </span>
              <br />& Network Slicing
            </h1>

            <p className="mb-12 max-w-3xl text-body-2xlg leading-relaxed text-dark-4 dark:text-gray-3 lg:text-xl lg:leading-8 text-center mx-auto">
              Explore the future of telecommunications with 5G Standalone and
              Network Slicing. Learn how to simulate these cutting-edge
              technologies using UERANSIM and gNBSim through hands-on experience
              with virtual 5G networks.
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
                <p className="text-sm text-dark-4 dark:text-gray-4">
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
                <p className="text-sm text-dark-4 dark:text-gray-4">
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
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-dark dark:text-white">
                  Hands-on Simulation
                </h3>
                <p className="text-sm text-dark-4 dark:text-gray-4">
                  Virtual lab experience with UERANSIM and gNBSim
                </p>
              </div>
            </div>

            <p className="mb-8 text-lg text-dark-4 dark:text-gray-2">
              Scroll down to explore the technology
            </p>
            <div className="flex justify-center">
              <div className="animate-bounce">
                <svg
                  className="w-6 h-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent dark:from-dark-2"></div>
      </div>

      {/* Advanced 5G Network Visualization Section */}
      <section className="relative py-32 bg-gradient-to-b from-white to-gray-1 dark:from-dark-2 dark:to-dark-3 overflow-hidden">
        <div className="absolute inset-0">
          {/* Advanced Network Background */}
          <div className="absolute inset-0 opacity-20 dark:opacity-30">
            <div
              className="absolute w-96 h-96 border border-primary/20 rounded-full"
              style={{
                top: "10%",
                left: "5%",
                transform: `rotate(${scrollY * 0.1}deg) scale(${1 + scrollY * 0.0001})`,
              }}
            />
            <div
              className="absolute w-80 h-80 border border-green-DEFAULT/20 rounded-full"
              style={{
                top: "30%",
                right: "10%",
                transform: `rotate(${-scrollY * 0.15}deg) scale(${1 + scrollY * 0.0001})`,
              }}
            />
            <div
              className="absolute w-64 h-64 border border-blue-DEFAULT/20 rounded-full"
              style={{
                bottom: "20%",
                left: "20%",
                transform: `rotate(${scrollY * 0.08}deg) scale(${1 + scrollY * 0.0001})`,
              }}
            />
          </div>

          {/* Enhanced Network Nodes */}
          <div
            className="absolute group cursor-pointer"
            style={{
              top: "20%",
              left: "12%",
              transform: `translateY(${scrollY * 0.1}px)`,
            }}
          >
            <div className="relative">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-DEFAULT rounded-full shadow-lg transform transition-all duration-300 group-hover:scale-125">
                <div className="absolute inset-0 bg-white/20 rounded-full animate-ping"></div>
                <div className="absolute inset-2 bg-white/80 dark:bg-dark-2/80 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                </div>
              </div>
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-primary/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Base Station Alpha
              </div>
            </div>
          </div>

          <div
            className="absolute group cursor-pointer"
            style={{
              top: "55%",
              left: "18%",
              transform: `translateY(${scrollY * -0.05}px)`,
            }}
          >
            <div className="relative">
              <div className="w-6 h-6 bg-gradient-to-br from-green-DEFAULT to-green-light-2 rounded-full shadow-lg transform transition-all duration-300 group-hover:scale-125">
                <div
                  className="absolute inset-0 bg-white/20 rounded-full animate-ping"
                  style={{ animationDelay: "0.5s" }}
                ></div>
                <div className="absolute inset-1 bg-white/80 dark:bg-dark-2/80 rounded-full flex items-center justify-center">
                  <div
                    className="w-2 h-2 bg-green-DEFAULT rounded-full animate-pulse"
                    style={{ animationDelay: "0.5s" }}
                  ></div>
                </div>
              </div>
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green-DEFAULT/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Edge Node Beta
              </div>
            </div>
          </div>

          <div
            className="absolute group cursor-pointer"
            style={{
              top: "35%",
              right: "15%",
              transform: `translateY(${scrollY * 0.08}px)`,
            }}
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-DEFAULT to-blue-light-2 rounded-full shadow-lg transform transition-all duration-300 group-hover:scale-125">
                <div
                  className="absolute inset-0 bg-white/20 rounded-full animate-ping"
                  style={{ animationDelay: "1s" }}
                ></div>
                <div className="absolute inset-2 bg-white/80 dark:bg-dark-2/80 rounded-full flex items-center justify-center">
                  <div
                    className="w-3 h-3 bg-blue-DEFAULT rounded-full animate-pulse"
                    style={{ animationDelay: "1s" }}
                  ></div>
                </div>
              </div>
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-blue-DEFAULT/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Core Gateway
              </div>
            </div>
          </div>

          <div
            className="absolute group cursor-pointer"
            style={{
              top: "65%",
              right: "8%",
              transform: `translateY(${scrollY * -0.12}px)`,
            }}
          >
            <div className="relative">
              <div className="w-5 h-5 bg-gradient-to-br from-orange-light-DEFAULT to-yellow-light-DEFAULT rounded-full shadow-lg transform transition-all duration-300 group-hover:scale-125">
                <div
                  className="absolute inset-0 bg-white/20 rounded-full animate-ping"
                  style={{ animationDelay: "1.5s" }}
                ></div>
                <div className="absolute inset-1 bg-white/80 dark:bg-dark-2/80 rounded-full flex items-center justify-center">
                  <div
                    className="w-1 h-1 bg-orange-light-DEFAULT rounded-full animate-pulse"
                    style={{ animationDelay: "1.5s" }}
                  ></div>
                </div>
              </div>
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-orange-light-DEFAULT/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                IoT Cluster
              </div>
            </div>
          </div>

          {/* Advanced Connection Lines with Animation */}
          <svg className="absolute inset-0 w-full h-full opacity-40">
            <defs>
              <linearGradient
                id="flowGradient1"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#5750F1" stopOpacity="0">
                  <animate
                    attributeName="stop-opacity"
                    values="0;1;0"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </stop>
                <stop offset="50%" stopColor="#3C50E0" stopOpacity="1">
                  <animate
                    attributeName="stop-opacity"
                    values="0;1;0"
                    dur="3s"
                    repeatCount="indefinite"
                    begin="0.5s"
                  />
                </stop>
                <stop offset="100%" stopColor="#22AD5C" stopOpacity="0">
                  <animate
                    attributeName="stop-opacity"
                    values="0;1;0"
                    dur="3s"
                    repeatCount="indefinite"
                    begin="1s"
                  />
                </stop>
              </linearGradient>
              <linearGradient
                id="flowGradient2"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#22AD5C" stopOpacity="0">
                  <animate
                    attributeName="stop-opacity"
                    values="0;1;0"
                    dur="4s"
                    repeatCount="indefinite"
                    begin="1s"
                  />
                </stop>
                <stop offset="50%" stopColor="#2CD673" stopOpacity="1">
                  <animate
                    attributeName="stop-opacity"
                    values="0;1;0"
                    dur="4s"
                    repeatCount="indefinite"
                    begin="1.5s"
                  />
                </stop>
                <stop offset="100%" stopColor="#3C50E0" stopOpacity="0">
                  <animate
                    attributeName="stop-opacity"
                    values="0;1;0"
                    dur="4s"
                    repeatCount="indefinite"
                    begin="2s"
                  />
                </stop>
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Dynamic data flow paths */}
            <path
              d="M 120 150 Q 300 80 520 200 Q 700 320 850 250"
              stroke="url(#flowGradient1)"
              strokeWidth="3"
              fill="none"
              filter="url(#glow)"
              strokeDasharray="20,10"
            >
              <animate
                attributeName="stroke-dashoffset"
                values="0;-30;0"
                dur="2s"
                repeatCount="indefinite"
              />
            </path>

            <path
              d="M 180 420 Q 350 280 580 380 Q 750 480 880 320"
              stroke="url(#flowGradient2)"
              strokeWidth="2"
              fill="none"
              filter="url(#glow)"
              strokeDasharray="15,8"
            >
              <animate
                attributeName="stroke-dashoffset"
                values="0;-23;0"
                dur="3s"
                repeatCount="indefinite"
                begin="0.5s"
              />
            </path>

            <path
              d="M 100 300 Q 250 200 400 320 Q 600 440 780 350"
              stroke="url(#flowGradient1)"
              strokeWidth="2"
              fill="none"
              filter="url(#glow)"
              strokeDasharray="10,5"
              opacity="0.7"
            >
              <animate
                attributeName="stroke-dashoffset"
                values="0;-15;0"
                dur="2.5s"
                repeatCount="indefinite"
                begin="1s"
              />
            </path>
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-heading-3 font-bold text-dark dark:text-white mb-6">
              Welcome to 5G Network Simulation
            </h2>
            <p className="text-xl text-dark-4 dark:text-gray-2 max-w-4xl mx-auto leading-relaxed">
              This interactive guide will introduce you to{" "}
              <strong>5G Standalone (5G-SA)</strong> and the concept of{" "}
              <strong>Network Slicing</strong>, guiding you through the core 5G
              architecture and how to simulate these technologies using UERANSIM
              and gNBSim.
            </p>
          </div>

          {/* Advanced 5G Core Visualization */}
          <div className="relative bg-gradient-to-br from-white via-gray-1/50 to-blue-light-5/30 dark:from-dark-2 dark:via-dark-3/50 dark:to-blue-DEFAULT/10 rounded-3xl shadow-6 p-8 mb-16 border border-gray-3/20 dark:border-gray-6/20">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-green-DEFAULT/5 dark:from-primary/10 dark:to-green-DEFAULT/10 rounded-3xl"></div>

            <div className="relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                {/* UE Devices */}
                <div className="space-y-6">
                  <div className="group cursor-pointer transform transition-all duration-300 hover:scale-105">
                    <div className="bg-gradient-to-br from-primary/10 to-blue-light-5/50 dark:from-primary/20 dark:to-blue-DEFAULT/20 rounded-xl p-4 border border-primary/20 dark:border-primary/30 shadow-lg">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-DEFAULT rounded-lg flex items-center justify-center shadow-md">
                          <svg
                            className="w-5 h-5 text-white"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H7V6h10v10z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-primary mb-1">
                            UE (User Equipment)
                          </h3>
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-green-DEFAULT rounded-full animate-pulse"></div>
                            <div
                              className="w-2 h-2 bg-green-DEFAULT rounded-full animate-pulse"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-green-DEFAULT rounded-full animate-pulse"
                              style={{ animationDelay: "0.4s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-dark-4 dark:text-gray-4">
                        Simulated 5G devices with active connections
                      </p>
                    </div>
                  </div>
                </div>

                {/* gNodeB */}
                <div className="space-y-6">
                  <div className="group cursor-pointer transform transition-all duration-300 hover:scale-105">
                    <div className="bg-gradient-to-br from-green-light-6/50 to-green-light-7 dark:from-green-DEFAULT/20 dark:to-green-DEFAULT/30 rounded-xl p-4 border border-green-DEFAULT/30 shadow-lg">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-DEFAULT to-green-light-2 rounded-lg flex items-center justify-center shadow-md">
                          <svg
                            className="w-5 h-5 text-white"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M3,9H17V7H3V9M4,6H16V4H4V6M5,3H15V1H5V3M4,10H16C17.11,10 18,10.89 18,12V20C18,21.11 17.11,22 16,22H4C2.89,22 2,21.11 2,20V12C2,10.89 2.89,10 4,10M4,12V20H16V12H4Z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-green-DEFAULT mb-1">
                            gNodeB
                          </h3>
                          <div className="flex space-x-1">
                            <div className="w-1 h-4 bg-green-DEFAULT rounded animate-pulse"></div>
                            <div
                              className="w-1 h-3 bg-green-light-2 rounded animate-pulse"
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className="w-1 h-5 bg-green-DEFAULT rounded animate-pulse"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                            <div
                              className="w-1 h-2 bg-green-light-2 rounded animate-pulse"
                              style={{ animationDelay: "0.3s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-dark-4 dark:text-gray-4">
                        5G base station with radio tower
                      </p>
                    </div>
                  </div>
                </div>

                {/* 5G Core - Center */}
                <div className="flex justify-center">
                  <div className="relative group cursor-pointer">
                    {/* Main Core */}
                    <div className="w-40 h-40 relative">
                      {/* Outer rotating ring */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-blue-DEFAULT to-green-DEFAULT p-1 animate-spin-slow">
                        <div className="w-full h-full rounded-full bg-white dark:bg-dark-2 flex items-center justify-center">
                          {/* Inner core */}
                          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary/20 via-blue-DEFAULT/20 to-green-DEFAULT/20 dark:from-primary/30 dark:via-blue-DEFAULT/30 dark:to-green-DEFAULT/30 flex items-center justify-center backdrop-blur-sm border border-white/30">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-blue-DEFAULT flex items-center justify-center shadow-lg relative overflow-hidden">
                              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                              <span className="text-white font-bold text-sm z-10">
                                5G Core
                              </span>
                              {/* Animated inner particles */}
                              <div className="absolute top-2 left-2 w-1 h-1 bg-white rounded-full animate-ping"></div>
                              <div
                                className="absolute bottom-3 right-3 w-1 h-1 bg-white rounded-full animate-ping"
                                style={{ animationDelay: "0.5s" }}
                              ></div>
                              <div
                                className="absolute top-1/2 left-1 w-0.5 h-0.5 bg-white rounded-full animate-ping"
                                style={{ animationDelay: "1s" }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Pulsing energy rings */}
                      <div className="absolute inset-0 w-40 h-40">
                        <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-ping"></div>
                        <div
                          className="absolute inset-2 border-3 border-blue-DEFAULT/30 rounded-full animate-ping"
                          style={{ animationDelay: "0.3s" }}
                        ></div>
                        <div
                          className="absolute inset-4 border-2 border-green-DEFAULT/40 rounded-full animate-ping"
                          style={{ animationDelay: "0.6s" }}
                        ></div>
                      </div>

                      {/* Orbiting micro-satellites */}
                      <div
                        className="absolute inset-0 animate-spin-slow"
                        style={{ animationDuration: "8s" }}
                      >
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-primary rounded-full shadow-lg"></div>
                        <div className="absolute top-1/2 -right-2 transform -translate-y-1/2 w-2 h-2 bg-green-DEFAULT rounded-full shadow-lg"></div>
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-blue-DEFAULT rounded-full shadow-lg"></div>
                        <div className="absolute top-1/2 -left-2 transform -translate-y-1/2 w-3 h-3 bg-orange-light-DEFAULT rounded-full shadow-lg"></div>
                      </div>
                    </div>

                    {/* Hover tooltip */}
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-dark/90 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                      Cloud-Native 5G Core Network
                    </div>
                  </div>
                </div>

                {/* Network Functions */}
                <div className="space-y-6">
                  <div className="group cursor-pointer transform transition-all duration-300 hover:scale-105">
                    <div className="bg-gradient-to-br from-blue-light-5/50 to-blue-light-4/30 dark:from-blue-DEFAULT/20 dark:to-blue-DEFAULT/30 rounded-xl p-4 border border-blue-DEFAULT/30 shadow-lg">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-DEFAULT to-blue-light-2 rounded-lg flex items-center justify-center shadow-md">
                          <svg
                            className="w-5 h-5 text-white"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12,2C6.48,2 2,6.48 2,12C2,17.52 6.48,22 12,22C17.52,22 22,17.52 22,12C22,6.48 17.52,2 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6Z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-blue-DEFAULT mb-1">
                            AMF/SMF/UPF
                          </h3>
                          <div className="flex space-x-2">
                            <div className="w-3 h-1 bg-blue-DEFAULT rounded animate-pulse"></div>
                            <div
                              className="w-2 h-1 bg-blue-light-2 rounded animate-pulse"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                            <div
                              className="w-4 h-1 bg-blue-DEFAULT rounded animate-pulse"
                              style={{ animationDelay: "0.4s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-dark-4 dark:text-gray-4">
                        Core network functions
                      </p>
                    </div>
                  </div>
                </div>

                {/* Network Slices */}
                <div className="space-y-6">
                  <div className="group cursor-pointer transform transition-all duration-300 hover:scale-105">
                    <div className="bg-gradient-to-br from-orange-light-DEFAULT/20 to-yellow-light-4/30 dark:from-orange-light-DEFAULT/30 dark:to-yellow-light-DEFAULT/20 rounded-xl p-4 border border-orange-light-DEFAULT/30 shadow-lg">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-light-DEFAULT to-yellow-light-DEFAULT rounded-lg flex items-center justify-center shadow-md">
                          <svg
                            className="w-5 h-5 text-white"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12,2L2,7L12,12L22,7L12,2M2,17L12,22L22,17M2,12L12,17L22,12" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-orange-light-DEFAULT mb-1">
                            Network Slices
                          </h3>
                          <div className="grid grid-cols-3 gap-1">
                            <div className="h-1 bg-red-DEFAULT rounded animate-pulse"></div>
                            <div
                              className="h-1 bg-green-DEFAULT rounded animate-pulse"
                              style={{ animationDelay: "0.3s" }}
                            ></div>
                            <div
                              className="h-1 bg-blue-DEFAULT rounded animate-pulse"
                              style={{ animationDelay: "0.6s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-dark-4 dark:text-gray-4">
                        Isolated virtual networks
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data flow indicators */}
              <div className="mt-8 flex justify-center items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-0.5 bg-primary rounded animate-pulse"></div>
                  <span className="text-xs text-dark-4 dark:text-gray-4">
                    Control Plane
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-0.5 bg-green-DEFAULT rounded animate-pulse"></div>
                  <span className="text-xs text-dark-4 dark:text-gray-4">
                    User Plane
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-0.5 bg-blue-DEFAULT rounded animate-pulse"></div>
                  <span className="text-xs text-dark-4 dark:text-gray-4">
                    Management Plane
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="bg-white dark:bg-dark-2">
        {/* What is 5G-SA Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-heading-2 font-bold text-dark dark:text-white mb-8">
                What is 5G-SA?
              </h2>
              <div className="bg-gradient-to-r from-primary/5 to-blue-light-5 dark:from-primary/10 dark:to-blue-DEFAULT/10 rounded-2xl p-8">
                <p className="text-lg leading-relaxed text-dark-4 dark:text-gray-3 mb-6">
                  <strong>5G Standalone (5G-SA)</strong> refers to a 5G network
                  deployment that uses a{" "}
                  <strong>5G New Radio (NR) access network</strong> and a new{" "}
                  <strong>cloud-native 5G Core</strong>, without reliance on a
                  4G/LTE core network.
                </p>
                <p className="text-lg leading-relaxed text-dark-4 dark:text-gray-3 mb-6">
                  In contrast, early "Non-Standalone" (NSA) 5G deployments
                  bolted 5G radios onto existing 4G cores, meaning the 5G radio
                  was still anchored by 4G for control signaling. With 5G-SA,
                  the 5G network can truly "stand alone" – the{" "}
                  <strong>gNodeB (5G base station)</strong> connects directly to
                  the 5G core.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-red-light-6 dark:bg-red-DEFAULT/10 rounded-lg p-6">
                    <h3 className="font-semibold text-red-DEFAULT mb-3">
                      NSA (Non-Standalone)
                    </h3>
                    <ul className="space-y-2 text-sm text-dark-4 dark:text-gray-4">
                      <li>• 4G eNodeB handles control tasks</li>
                      <li>• 5G cell primarily boosts data throughput</li>
                      <li>• Still anchored by 4G core</li>
                      <li>• Limited 5G capabilities</li>
                    </ul>
                  </div>
                  <div className="bg-green-light-7 dark:bg-green-DEFAULT/10 rounded-lg p-6">
                    <h3 className="font-semibold text-green-DEFAULT mb-3">
                      SA (Standalone)
                    </h3>
                    <ul className="space-y-2 text-sm text-dark-4 dark:text-gray-4">
                      <li>• 5G NR cell handles both control and data</li>
                      <li>• Direct connection to 5G core</li>
                      <li>• Enables URLLC and mMTC</li>
                      <li>• Full 5G feature set available</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Network Slicing Section */}
        <section className="py-20 px-6 bg-gray-1 dark:bg-dark-3">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-heading-2 font-bold text-dark dark:text-white mb-8">
              What is Network Slicing?
            </h2>
            <div className="bg-white dark:bg-dark-2 rounded-2xl p-8 shadow-6">
              <p className="text-lg leading-relaxed text-dark-4 dark:text-gray-3 mb-6">
                Network slicing is a key feature of 5G that allows a single
                physical network to be <strong>"sliced"</strong>
                into multiple virtual networks tailored to different services or
                customer needs. Each slice has its own isolated resources and
                characteristics.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="bg-blue-light-5 dark:bg-blue-DEFAULT/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <span className="text-blue-DEFAULT font-bold">eMBB</span>
                  </div>
                  <h3 className="font-semibold text-dark dark:text-white mb-2">
                    Enhanced Mobile Broadband
                  </h3>
                  <p className="text-sm text-dark-4 dark:text-gray-4">
                    High data-rate services like 4K video streaming
                  </p>
                </div>

                <div className="text-center">
                  <div className="bg-red-light-6 dark:bg-red-DEFAULT/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <span className="text-red-DEFAULT font-bold">URLLC</span>
                  </div>
                  <h3 className="font-semibold text-dark dark:text-white mb-2">
                    Ultra-Reliable Low Latency
                  </h3>
                  <p className="text-sm text-dark-4 dark:text-gray-4">
                    Mission-critical applications like autonomous driving
                  </p>
                </div>

                <div className="text-center">
                  <div className="bg-green-light-6 dark:bg-green-DEFAULT/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <span className="text-green-DEFAULT font-bold">mMTC</span>
                  </div>
                  <h3 className="font-semibold text-dark dark:text-white mb-2">
                    Massive Machine-Type Communications
                  </h3>
                  <p className="text-sm text-dark-4 dark:text-gray-4">
                    IoT devices in huge numbers
                  </p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-green-light-6/30 dark:from-primary/10 dark:to-green-DEFAULT/10 rounded-lg">
                <h4 className="font-semibold text-dark dark:text-white mb-2">
                  Key Benefits
                </h4>
                <p className="text-dark-4 dark:text-gray-4">
                  Network slicing enables 5G to serve enterprise verticals and
                  new applications without one use case degrading another. Each
                  slice can have its own Quality of Service (QoS) profile and
                  security requirements.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core 5G Architecture Section */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-heading-2 font-bold text-dark dark:text-white mb-8 text-center">
              Core 5G Architecture
            </h2>
            <p className="text-lg text-dark-4 dark:text-gray-2 text-center mb-12 max-w-3xl mx-auto">
              The 5G core is built on a Service-Based Architecture with many
              specialized Network Functions (NFs) that work together in a
              cloud-native environment.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <div className="bg-white dark:bg-dark-2 rounded-xl p-6 shadow-card">
                <div className="bg-primary/10 dark:bg-primary/20 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <span className="text-primary font-bold text-sm">AMF</span>
                </div>
                <h3 className="font-semibold text-dark dark:text-white mb-3">
                  Access and Mobility Management Function
                </h3>
                <p className="text-sm text-dark-4 dark:text-gray-4">
                  Handles device registration, mobility management, and
                  authentication coordination. The first point of contact in the
                  core for the gNodeB.
                </p>
              </div>

              <div className="bg-white dark:bg-dark-2 rounded-xl p-6 shadow-card">
                <div className="bg-blue-light-5 dark:bg-blue-DEFAULT/20 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <span className="text-blue-DEFAULT font-bold text-sm">
                    SMF
                  </span>
                </div>
                <h3 className="font-semibold text-dark dark:text-white mb-3">
                  Session Management Function
                </h3>
                <p className="text-sm text-dark-4 dark:text-gray-4">
                  Manages user sessions and handles the setup and teardown of
                  data connections. Allocates IP addresses and configures the
                  UPF.
                </p>
              </div>

              <div className="bg-white dark:bg-dark-2 rounded-xl p-6 shadow-card">
                <div className="bg-green-light-6 dark:bg-green-DEFAULT/20 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <span className="text-green-DEFAULT font-bold text-sm">
                    UPF
                  </span>
                </div>
                <h3 className="font-semibold text-dark dark:text-white mb-3">
                  User Plane Function
                </h3>
                <p className="text-sm text-dark-4 dark:text-gray-4">
                  The data plane anchor that routes user traffic to the internet
                  or data network. Applies QoS rules and forwarding for user
                  packets.
                </p>
              </div>

              <div className="bg-white dark:bg-dark-2 rounded-xl p-6 shadow-card">
                <div className="bg-orange-light-DEFAULT/20 dark:bg-orange-light-DEFAULT/30 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <span className="text-orange-light-DEFAULT font-bold text-sm">
                    AUSF
                  </span>
                </div>
                <h3 className="font-semibold text-dark dark:text-white mb-3">
                  Authentication Server Function
                </h3>
                <p className="text-sm text-dark-4 dark:text-gray-4">
                  Dedicated to handling authentication checks. Works with UDM to
                  authenticate subscriber identity using 5G-AKA or EAP methods.
                </p>
              </div>

              <div className="bg-white dark:bg-dark-2 rounded-xl p-6 shadow-card">
                <div className="bg-yellow-light-DEFAULT/20 dark:bg-yellow-dark-DEFAULT/30 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <span className="text-yellow-dark-DEFAULT font-bold text-sm">
                    PCF
                  </span>
                </div>
                <h3 className="font-semibold text-dark dark:text-white mb-3">
                  Policy Control Function
                </h3>
                <p className="text-sm text-dark-4 dark:text-gray-4">
                  The policy brain of the system. Governs policy and QoS rules
                  for users, ensuring each slice's traffic is treated according
                  to its SLA.
                </p>
              </div>

              <div className="bg-white dark:bg-dark-2 rounded-xl p-6 shadow-card">
                <div className="bg-gray-4 dark:bg-gray-6 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <span className="text-gray-7 dark:text-gray-2 font-bold text-sm">
                    NSSF
                  </span>
                </div>
                <h3 className="font-semibold text-dark dark:text-white mb-3">
                  Network Slice Selection Function
                </h3>
                <p className="text-sm text-dark-4 dark:text-gray-4">
                  Determines which network slice should serve a device based on
                  subscription and request parameters. Key for network slicing
                  functionality.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Simulate 5G-SA Section */}
        <section className="py-20 px-6 bg-gray-1 dark:bg-dark-3">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-heading-2 font-bold text-dark dark:text-white mb-8 text-center">
              Why Simulate 5G-SA?
            </h2>
            <div className="bg-white dark:bg-dark-2 rounded-2xl p-8 shadow-6">
              <p className="text-lg text-dark-4 dark:text-gray-2 mb-8 text-center">
                5G development can be costly and complex – but simulation
                provides an accessible playground. Create virtual lab setups
                where you run 5G core software and RAN/UE emulators on standard
                computers.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-dark dark:text-white mb-4 flex items-center">
                    <div className="w-8 h-8 bg-green-light-6 dark:bg-green-DEFAULT/20 rounded-full flex items-center justify-center mr-3">
                      <span className="text-green-DEFAULT text-sm">💰</span>
                    </div>
                    Cost & Accessibility
                  </h3>
                  <p className="text-dark-4 dark:text-gray-4 mb-6">
                    Real 5G infrastructure is expensive and not readily
                    available. Simulation tools let anyone experiment with a 5G
                    core using a normal PC, dramatically lowering the barrier to
                    entry.
                  </p>

                  <h3 className="font-semibold text-dark dark:text-white mb-4 flex items-center">
                    <div className="w-8 h-8 bg-blue-light-5 dark:bg-blue-DEFAULT/20 rounded-full flex items-center justify-center mr-3">
                      <span className="text-blue-DEFAULT text-sm">🔬</span>
                    </div>
                    Safety & Testing
                  </h3>
                  <p className="text-dark-4 dark:text-gray-4">
                    Prototype and test configurations without risking real
                    networks. Try new network slice configurations or observe
                    how misbehaving UEs impact the core in a controlled manner.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-dark dark:text-white mb-4 flex items-center">
                    <div className="w-8 h-8 bg-orange-light-DEFAULT/20 dark:bg-orange-light-DEFAULT/30 rounded-full flex items-center justify-center mr-3">
                      <span className="text-orange-light-DEFAULT text-sm">
                        ⚡
                      </span>
                    </div>
                    Rapid Iteration
                  </h3>
                  <p className="text-dark-4 dark:text-gray-4 mb-6">
                    Full visibility into every message between UE, gNB, and
                    core. Repeat scenarios quickly and see NAS signaling and
                    NGAP messages directly in console outputs.
                  </p>

                  <h3 className="font-semibold text-dark dark:text-white mb-4 flex items-center">
                    <div className="w-8 h-8 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mr-3">
                      <span className="text-primary text-sm">🔧</span>
                    </div>
                    Feature Development
                  </h3>
                  <p className="text-dark-4 dark:text-gray-4">
                    Build custom 5G applications or MEC services with a
                    simulated 5G-SA network. Test integration via standard
                    interfaces as if on a real network.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Simulation Tools Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-heading-2 font-bold text-dark dark:text-white mb-8 text-center">
              Simulating with UERANSIM and gNBSIM
            </h2>

            <div className="space-y-8">
              <div className="bg-gradient-to-r from-primary/5 to-blue-light-5 dark:from-primary/10 dark:to-blue-DEFAULT/10 rounded-2xl p-8">
                <div className="flex items-start space-x-6">
                  <div className="bg-primary/20 dark:bg-primary/30 rounded-lg p-4 flex-shrink-0">
                    <h3 className="font-bold text-primary text-lg">UERANSIM</h3>
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark dark:text-white mb-3">
                      Open-Source UE/RAN Simulator
                    </h4>
                    <p className="text-dark-4 dark:text-gray-4 mb-4">
                      UERANSIM provides a 5G UE and gNodeB implementation in
                      software. It can imitate a 5G phone (UE) and a 5G base
                      station (gNB) on your machine, implementing 5G NR
                      protocols at a high level.
                    </p>
                    <ul className="space-y-2 text-sm text-dark-4 dark:text-gray-4">
                      <li>• Comprehensive simulation of 5G air interface</li>
                      <li>• Closely follows 3GPP behavior</li>
                      <li>• Great for end-to-end testing and learning</li>
                      <li>• Full registration and data flow visibility</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-light-6/30 to-green-light-7 dark:from-green-DEFAULT/10 dark:to-green-DEFAULT/20 rounded-2xl p-8">
                <div className="flex items-start space-x-6">
                  <div className="bg-green-DEFAULT/20 dark:bg-green-DEFAULT/30 rounded-lg p-4 flex-shrink-0">
                    <h3 className="font-bold text-green-DEFAULT text-lg">
                      gNBSim
                    </h3>
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark dark:text-white mb-3">
                      Lightweight gNB/UE Simulator
                    </h4>
                    <p className="text-dark-4 dark:text-gray-4 mb-4">
                      Written in Go, gNBSim can simulate a gNB and multiple UEs.
                      Focuses on control-plane messages and is excellent for
                      load testing and scripted scenarios.
                    </p>
                    <ul className="space-y-2 text-sm text-dark-4 dark:text-gray-4">
                      <li>• Minimal and flexible design</li>
                      <li>• Great for testing many UEs simultaneously</li>
                      <li>• Configurable sequence of events</li>
                      <li>• Perfect for network slicing experiments</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-white dark:bg-dark-2 rounded-2xl shadow-6">
              <h3 className="font-semibold text-dark dark:text-white mb-4 text-center">
                Complete Setup Architecture
              </h3>
              <div className="text-center">
                <div className="inline-flex items-center space-x-8 bg-gradient-to-r from-gray-1 to-gray-2 dark:from-dark-3 dark:to-dark-4 rounded-lg p-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/20 dark:bg-primary/30 rounded-full flex items-center justify-center mb-2">
                      <span className="text-primary font-bold">5G Core</span>
                    </div>
                    <span className="text-sm text-dark-4 dark:text-gray-4">
                      Open5GS/free5GC
                    </span>
                  </div>
                  <div className="text-primary text-2xl">↔</div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-DEFAULT/20 dark:bg-green-DEFAULT/30 rounded-full flex items-center justify-center mb-2">
                      <span className="text-green-DEFAULT font-bold">RAN</span>
                    </div>
                    <span className="text-sm text-dark-4 dark:text-gray-4">
                      UERANSIM/gNBSim
                    </span>
                  </div>
                  <div className="text-green-DEFAULT text-2xl">↔</div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-DEFAULT/20 dark:bg-blue-DEFAULT/30 rounded-full flex items-center justify-center mb-2">
                      <span className="text-blue-DEFAULT font-bold">UE</span>
                    </div>
                    <span className="text-sm text-dark-4 dark:text-gray-4">
                      Virtual devices
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-center text-dark-4 dark:text-gray-4 mt-6">
                No physical radio required – the entire RAN is virtual, giving
                you hands-on experience with 5G network procedures, slice
                selection, and data transfer.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-20 px-6 bg-gradient-to-br from-primary/5 via-blue-light-5/50 to-green-light-6/30 dark:from-primary/10 dark:via-blue-DEFAULT/10 dark:to-green-DEFAULT/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-heading-2 font-bold text-dark dark:text-white mb-6">
              Ready to Start Your 5G Journey?
            </h2>
            <p className="text-xl text-dark-4 dark:text-gray-2 mb-8 max-w-3xl mx-auto">
              You now have a comprehensive understanding of 5G-SA and network
              slicing. It's time to put this knowledge into practice with
              hands-on simulation exercises using UERANSIM and gNBSim.
            </p>
            <p className="text-lg text-dark-4 dark:text-gray-4 mb-12">
              By the end of this simulation experience, you'll not only
              understand 5G-SA and network slicing theoretically, but you'll
              also have practical experience with them – which is both
              educational and essential for 5G development.
            </p>

            {/* CTA Button */}
            <div className="flex justify-center">
              <GetStartedButton onClick={() => setIsModalOpen(true)} />
            </div>

            <p className="text-sm text-dark-4 dark:text-gray-4 mt-6">
              Begin your hands-on 5G network simulation and unlock the full
              potential of standalone 5G architecture
            </p>
          </div>
        </section>
      </div>

      {/* Signup Modal */}
      <SignupModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </>
  );
}
