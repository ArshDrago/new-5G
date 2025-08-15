"use client";

import { Card, CardContent } from "@/components/ui/card";
import { DashboardLayout } from "@/components/Layouts/DashboardLayout";
import { Clock, Zap, Wifi, Settings } from "lucide-react";

export default function NetworkSlicingPage() {
  return (
    <DashboardLayout>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-blue-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Network Slicing Configuration
                </h1>
                <p className="text-blue-100 mt-2">
                  Advanced 5G network slicing capabilities for different service types
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-yellow-400 animate-pulse"></div>
                <span className="text-lg font-medium bg-yellow-600 px-4 py-2 rounded-lg">
                  Coming Soon
                </span>
              </div>
            </div>
          </div>

          {/* Coming Soon Content */}
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <div className="text-center max-w-2xl">
              {/* Icon */}
              <div className="mb-8 flex justify-center">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-r from-primary to-blue-600 rounded-full flex items-center justify-center">
                    <Settings className="w-12 h-12 text-white animate-spin-slow" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <Clock className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              {/* Main Message */}
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Network Slicing Coming Soon!
              </h2>
              
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                We're working hard to bring you advanced network slicing capabilities that will revolutionize how you manage and optimize your 5G network resources.
              </p>

              {/* Features Preview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Zap className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      eMBB Slices
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Enhanced Mobile Broadband for high-speed data applications
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      URLLC Slices
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Ultra-Reliable Low Latency for critical applications
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Wifi className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      mMTC Slices
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Massive Machine Type Communications for IoT devices
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Timeline */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  What to Expect
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">
                      Dynamic network slice creation and management
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">
                      Real-time slice performance monitoring
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">
                      SLA management and resource allocation
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">
                      Multi-tenant slice isolation and security
                    </span>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="mt-8 text-center">
                <p className="text-gray-600 dark:text-gray-400">
                  Have questions about network slicing? 
                  <a href="mailto:support@5gsim.com" className="text-primary hover:underline ml-1">
                    Contact our team
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
