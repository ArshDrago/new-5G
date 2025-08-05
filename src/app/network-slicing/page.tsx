"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/Layouts/DashboardLayout";
import { NetworkIcon, ServerIcon, RadioIcon, SettingsIcon, MonitorIcon, ShieldIcon } from "lucide-react";

// Network Slice Card Component
function NetworkSliceCard({ 
  name, 
  type, 
  status, 
  color,
  description,
  metrics 
}: {
  name: string;
  type: string;
  status: 'active' | 'inactive' | 'deploying';
  color: string;
  description: string;
  metrics: {
    latency: string;
    bandwidth: string;
    reliability: string;
  };
}) {
  const statusColors = {
    active: 'bg-green-light-5 text-green-DEFAULT border-green-DEFAULT',
    inactive: 'bg-gray-2 text-text-secondary-DEFAULT border-stroke',
    deploying: 'bg-yellow-light-4 text-yellow-DEFAULT border-yellow-DEFAULT'
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-card border border-stroke dark:border-stroke-dark p-6 hover:shadow-card-2 transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-4 h-4 rounded-full ${color}`}></div>
          <h3 className="text-lg font-semibold text-text-primary-DEFAULT dark:text-text-primary-dark">{name}</h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium border ${statusColors[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
      
      <p className="text-text-secondary-DEFAULT dark:text-text-secondary-dark text-sm mb-2">{type}</p>
      <p className="text-text-secondary-DEFAULT dark:text-text-secondary-dark text-sm mb-4">{description}</p>
      
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-text-secondary-DEFAULT dark:text-text-secondary-dark">Latency</p>
          <p className="font-semibold text-text-primary-DEFAULT dark:text-text-primary-dark">{metrics.latency}</p>
        </div>
        <div>
          <p className="text-text-secondary-DEFAULT dark:text-text-secondary-dark">Bandwidth</p>
          <p className="font-semibold text-text-primary-DEFAULT dark:text-text-primary-dark">{metrics.bandwidth}</p>
        </div>
        <div>
          <p className="text-text-secondary-DEFAULT dark:text-text-secondary-dark">Reliability</p>
          <p className="font-semibold text-text-primary-DEFAULT dark:text-text-primary-dark">{metrics.reliability}</p>
        </div>
      </div>
    </div>
  );
}

export default function NetworkSlicingPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const networkSlices = [
    {
      name: "eMBB Slice",
      type: "Enhanced Mobile Broadband",
      status: 'active' as const,
      color: "bg-blue-DEFAULT",
      description: "High-speed data services for consumer applications",
      metrics: {
        latency: "10ms",
        bandwidth: "1Gbps",
        reliability: "99.9%"
      }
    },
    {
      name: "URLLC Slice",
      type: "Ultra-Reliable Low Latency",
      status: 'deploying' as const,
      color: "bg-green-DEFAULT",
      description: "Mission-critical applications requiring ultra-low latency",
      metrics: {
        latency: "1ms",
        bandwidth: "100Mbps",
        reliability: "99.999%"
      }
    },
    {
      name: "mMTC Slice",
      type: "Massive Machine Type Communications",
      status: 'inactive' as const,
      color: "bg-secondary-DEFAULT",
      description: "IoT and sensor networks with massive device connectivity",
      metrics: {
        latency: "100ms",
        bandwidth: "1Mbps",
        reliability: "99%"
      }
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-lg p-8 text-white">
          <div className="flex items-center space-x-3 mb-4">
            <NetworkIcon className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Network Slicing</h1>
          </div>
          <p className="text-blue-100 text-lg">
            Create and manage isolated network slices with customized performance characteristics
          </p>
        </div>

        {/* Coming Soon Notice */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-lg p-6 border border-blue-200 dark:border-gray-700">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              🚧 Advanced Network Slicing - Coming Soon!
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">
              Advanced network slicing capabilities are in development and will be available soon.
              Stay tuned for isolated, QoS-tailored network slices!
            </p>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <ServerIcon className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-2 mx-auto" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Service-Based Architecture</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Microservices-based slicing</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <ShieldIcon className="w-8 h-8 text-cyan-600 dark:text-cyan-400 mb-2 mx-auto" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Slice Isolation</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Complete traffic isolation</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <MonitorIcon className="w-8 h-8 text-green-600 dark:text-green-400 mb-2 mx-auto" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Real-time Monitoring</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Performance analytics</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-card border border-stroke dark:border-stroke-dark">
          <div className="border-b border-stroke dark:border-stroke-dark">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview', icon: NetworkIcon },
                { id: 'slices', label: 'Network Slices', icon: ServerIcon },
                { id: 'templates', label: 'Templates', icon: SettingsIcon },
                { id: 'monitoring', label: 'Monitoring', icon: MonitorIcon }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-text-secondary-DEFAULT dark:text-text-secondary-dark hover:text-text-primary-DEFAULT dark:hover:text-text-primary-dark'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-text-primary-DEFAULT dark:text-text-primary-dark">Network Slicing Overview</h2>
                <p className="text-text-secondary-DEFAULT dark:text-text-secondary-dark">
                  Network slicing enables the creation of multiple virtual networks on shared physical infrastructure, 
                  each optimized for specific use cases and service requirements.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-light-5 dark:bg-blue-dark/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ServerIcon className="w-8 h-8 text-blue-DEFAULT" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary-DEFAULT dark:text-text-primary-dark mb-2">eMBB</h3>
                    <p className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">Enhanced Mobile Broadband for high-speed data</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-light-5 dark:bg-green-dark/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <RadioIcon className="w-8 h-8 text-green-DEFAULT" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary-DEFAULT dark:text-text-primary-dark mb-2">URLLC</h3>
                    <p className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">Ultra-Reliable Low Latency Communications</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-surface dark:bg-surface-dark rounded-full flex items-center justify-center mx-auto mb-4">
                      <NetworkIcon className="w-8 h-8 text-secondary-DEFAULT" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary-DEFAULT dark:text-text-primary-dark mb-2">mMTC</h3>
                    <p className="text-sm text-text-secondary-DEFAULT dark:text-text-secondary-dark">Massive Machine Type Communications</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'slices' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-text-primary-DEFAULT dark:text-text-primary-dark">Active Network Slices</h2>
                  <button className="bg-primary hover:bg-primary-light text-white px-4 py-2 rounded-lg transition-colors" disabled>
                    Create Slice (Coming Soon)
                  </button>
                </div>
                
                <div className="grid gap-6">
                  {networkSlices.map((slice, index) => (
                    <NetworkSliceCard key={index} {...slice} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'templates' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-text-primary-DEFAULT dark:text-text-primary-dark">Slice Templates</h2>
                <p className="text-text-secondary-DEFAULT dark:text-text-secondary-dark">
                  Pre-configured templates for common network slice types will be available here.
                </p>
                <div className="bg-surface dark:bg-surface-dark rounded-lg p-8 text-center">
                  <SettingsIcon className="w-12 h-12 text-text-secondary-DEFAULT dark:text-text-secondary-dark mx-auto mb-4" />
                  <p className="text-text-secondary-DEFAULT dark:text-text-secondary-dark">Template management coming soon</p>
                </div>
              </div>
            )}

            {activeTab === 'monitoring' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-text-primary-DEFAULT dark:text-text-primary-dark">Slice Monitoring</h2>
                <p className="text-text-secondary-DEFAULT dark:text-text-secondary-dark">
                  Real-time monitoring and analytics for network slice performance.
                </p>
                <div className="bg-surface dark:bg-surface-dark rounded-lg p-8 text-center">
                  <MonitorIcon className="w-12 h-12 text-text-secondary-DEFAULT dark:text-text-secondary-dark mx-auto mb-4" />
                  <p className="text-text-secondary-DEFAULT dark:text-text-secondary-dark">Monitoring dashboard coming soon</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
