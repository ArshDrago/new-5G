"use client";

import { Card, CardContent } from "@/components/ui/card";
import { DashboardLayout } from "@/components/Layouts/DashboardLayout";
import { Zap, Clock, Wifi } from "lucide-react";

export default function NetworkSlicingPage() {
  return (
    <DashboardLayout>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-700 to-gray-800 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Network Slicing Configuration
                </h1>
                <p className="text-blue-100 mt-2">
                  5G network slicing for different service types
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-lg font-medium bg-yellow-600 px-4 py-2 rounded-lg">
                  Coming Soon
                </span>
              </div>
            </div>
          </div>

          {/* Coming Soon Content */}
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <div className="text-center max-w-2xl">
              {/* Main Message */}
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Network Slicing Coming Soon
              </h2>
              
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                This feature will allow you to configure and manage different types of network slices for your 5G deployment.
              </p>

              {/* Features Preview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gray-50 dark:bg-gray-900 border-2 border-gray-300 dark:border-gray-600">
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

                <Card className="bg-gray-50 dark:bg-gray-900 border-2 border-gray-300 dark:border-gray-600">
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

                <Card className="bg-gray-50 dark:bg-gray-900 border-2 border-gray-300 dark:border-gray-600">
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
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
