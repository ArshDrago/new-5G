"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";

export default function SettingsPage() {
  const { signedIn } = useAuth();
  const router = useRouter();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Settings state
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      desktop: false,
      mobile: true,
      updates: true,
    },
    privacy: {
      profileVisible: true,
      activityVisible: false,
      allowMessages: true,
    },
    preferences: {
      language: "en",
      timezone: "Asia/Kolkata",
      autoSave: true,
      compactMode: false,
    },
    simulation: {
      autoStart: false,
      saveConfigs: true,
      debugMode: false,
      maxCores: 4,
    },
  });

  useEffect(() => {
    setMounted(true);
    // Load settings from localStorage
    const savedSettings = localStorage.getItem("userSettings");
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // Redirect if not signed in
  if (!signedIn) {
    router.replace("/");
    return null;
  }

  const handleSettingChange = (
    category: string,
    setting: string,
    value: boolean | string | number,
  ) => {
    const newSettings = {
      ...settings,
      [category]: {
        ...settings[category as keyof typeof settings],
        [setting]: value,
      },
    };
    setSettings(newSettings);
    localStorage.setItem("userSettings", JSON.stringify(newSettings));
  };

  const resetSettings = () => {
    if (
      confirm(
        "Are you sure you want to reset all settings to default? This action cannot be undone.",
      )
    ) {
      const defaultSettings = {
        notifications: {
          email: true,
          desktop: false,
          mobile: true,
          updates: true,
        },
        privacy: {
          profileVisible: true,
          activityVisible: false,
          allowMessages: true,
        },
        preferences: {
          language: "en",
          timezone: "Asia/Kolkata",
          autoSave: true,
          compactMode: false,
        },
        simulation: {
          autoStart: false,
          saveConfigs: true,
          debugMode: false,
          maxCores: 4,
        },
      };
      setSettings(defaultSettings);
      localStorage.setItem("userSettings", JSON.stringify(defaultSettings));
      alert("Settings have been reset to default values.");
    }
  };

  if (!mounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <div className="bg-gray-1 dark:bg-[#020d1a] min-h-screen p-6">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-heading-3 font-bold text-dark dark:text-white mb-2">
            Account Settings
          </h1>
          <p className="text-dark-5 dark:text-dark-6">
            Customize your experience and manage your account preferences
          </p>
        </div>

        <div className="space-y-8">
          {/* Theme Settings */}
          <div className="bg-white dark:bg-dark-2 rounded-2xl shadow-card p-8">
            <h2 className="text-xl font-semibold text-dark dark:text-white mb-6">
              Appearance
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-4 dark:text-gray-1 mb-3">
                  Theme
                </label>
                <div className="flex gap-4">
                  <button
                    onClick={() => setTheme("light")}
                    className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-colors ${
                      resolvedTheme === "light"
                        ? "border-primary bg-primary/5"
                        : "border-stroke dark:border-dark-3 hover:border-primary/50"
                    }`}
                  >
                    <div className="w-6 h-6 bg-white border-2 border-gray-300 rounded"></div>
                    <span className="text-dark dark:text-white">Light</span>
                  </button>
                  <button
                    onClick={() => setTheme("dark")}
                    className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-colors ${
                      resolvedTheme === "dark"
                        ? "border-primary bg-primary/5"
                        : "border-stroke dark:border-dark-3 hover:border-primary/50"
                    }`}
                  >
                    <div className="w-6 h-6 bg-gray-800 border-2 border-gray-600 rounded"></div>
                    <span className="text-dark dark:text-white">Dark</span>
                  </button>
                  <button
                    onClick={() => setTheme("system")}
                    className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-colors ${
                      theme === "system"
                        ? "border-primary bg-primary/5"
                        : "border-stroke dark:border-dark-3 hover:border-primary/50"
                    }`}
                  >
                    <div className="w-6 h-6 bg-gradient-to-r from-white to-gray-800 border-2 border-gray-400 rounded"></div>
                    <span className="text-dark dark:text-white">System</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-dark dark:text-white">
                    Compact Mode
                  </label>
                  <p className="text-sm text-dark-5 dark:text-dark-6">
                    Reduce spacing and padding for a denser layout
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.preferences.compactMode}
                    onChange={(e) =>
                      handleSettingChange(
                        "preferences",
                        "compactMode",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white dark:bg-dark-2 rounded-2xl shadow-card p-8">
            <h2 className="text-xl font-semibold text-dark dark:text-white mb-6">
              Notifications
            </h2>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-dark dark:text-white">
                    Email Notifications
                  </label>
                  <p className="text-sm text-dark-5 dark:text-dark-6">
                    Receive notifications about simulation status and updates
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.notifications.email}
                    onChange={(e) =>
                      handleSettingChange(
                        "notifications",
                        "email",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-dark dark:text-white">
                    Desktop Notifications
                  </label>
                  <p className="text-sm text-dark-5 dark:text-dark-6">
                    Show browser notifications for important events
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.notifications.desktop}
                    onChange={(e) =>
                      handleSettingChange(
                        "notifications",
                        "desktop",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-dark dark:text-white">
                    Product Updates
                  </label>
                  <p className="text-sm text-dark-5 dark:text-dark-6">
                    Get notified about new features and improvements
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.notifications.updates}
                    onChange={(e) =>
                      handleSettingChange(
                        "notifications",
                        "updates",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="bg-white dark:bg-dark-2 rounded-2xl shadow-card p-8">
            <h2 className="text-xl font-semibold text-dark dark:text-white mb-6">
              Privacy & Security
            </h2>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-dark dark:text-white">
                    Public Profile
                  </label>
                  <p className="text-sm text-dark-5 dark:text-dark-6">
                    Make your profile visible to other users
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.privacy.profileVisible}
                    onChange={(e) =>
                      handleSettingChange(
                        "privacy",
                        "profileVisible",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-dark dark:text-white">
                    Activity Tracking
                  </label>
                  <p className="text-sm text-dark-5 dark:text-dark-6">
                    Allow tracking of your simulation activity for analytics
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.privacy.activityVisible}
                    onChange={(e) =>
                      handleSettingChange(
                        "privacy",
                        "activityVisible",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Simulation Settings */}
          <div className="bg-white dark:bg-dark-2 rounded-2xl shadow-card p-8">
            <h2 className="text-xl font-semibold text-dark dark:text-white mb-6">
              Simulation Preferences
            </h2>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-dark dark:text-white">
                    Auto-start Simulations
                  </label>
                  <p className="text-sm text-dark-5 dark:text-dark-6">
                    Automatically start simulations when configurations are
                    loaded
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.simulation.autoStart}
                    onChange={(e) =>
                      handleSettingChange(
                        "simulation",
                        "autoStart",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-dark dark:text-white">
                    Save Configurations
                  </label>
                  <p className="text-sm text-dark-5 dark:text-dark-6">
                    Automatically save simulation configurations
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.simulation.saveConfigs}
                    onChange={(e) =>
                      handleSettingChange(
                        "simulation",
                        "saveConfigs",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-dark dark:text-white">
                    Debug Mode
                  </label>
                  <p className="text-sm text-dark-5 dark:text-dark-6">
                    Enable detailed logging and debug information
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.simulation.debugMode}
                    onChange={(e) =>
                      handleSettingChange(
                        "simulation",
                        "debugMode",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark dark:text-white mb-3">
                  Maximum CPU Cores for Simulation
                </label>
                <select
                  value={settings.simulation.maxCores}
                  onChange={(e) =>
                    handleSettingChange(
                      "simulation",
                      "maxCores",
                      parseInt(e.target.value),
                    )
                  }
                  className="w-full border border-stroke dark:border-dark-3 rounded-lg px-4 py-3 bg-white dark:bg-dark-2 text-dark dark:text-white focus:border-primary focus:outline-none"
                >
                  <option value={1}>1 Core</option>
                  <option value={2}>2 Cores</option>
                  <option value={4}>4 Cores</option>
                  <option value={8}>8 Cores</option>
                  <option value={16}>16 Cores</option>
                </select>
              </div>
            </div>
          </div>

          {/* Language & Region */}
          <div className="bg-white dark:bg-dark-2 rounded-2xl shadow-card p-8">
            <h2 className="text-xl font-semibold text-dark dark:text-white mb-6">
              Language & Region
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-dark dark:text-white mb-3">
                  Language
                </label>
                <select
                  value={settings.preferences.language}
                  onChange={(e) =>
                    handleSettingChange(
                      "preferences",
                      "language",
                      e.target.value,
                    )
                  }
                  className="w-full border border-stroke dark:border-dark-3 rounded-lg px-4 py-3 bg-white dark:bg-dark-2 text-dark dark:text-white focus:border-primary focus:outline-none"
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                  <option value="bn">Bengali</option>
                  <option value="te">Telugu</option>
                  <option value="ta">Tamil</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark dark:text-white mb-3">
                  Timezone
                </label>
                <select
                  value={settings.preferences.timezone}
                  onChange={(e) =>
                    handleSettingChange(
                      "preferences",
                      "timezone",
                      e.target.value,
                    )
                  }
                  className="w-full border border-stroke dark:border-dark-3 rounded-lg px-4 py-3 bg-white dark:bg-dark-2 text-dark dark:text-white focus:border-primary focus:outline-none"
                >
                  <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">
                    America/New_York (EST)
                  </option>
                  <option value="Europe/London">Europe/London (GMT)</option>
                  <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-light-6 dark:bg-red-DEFAULT/10 rounded-2xl border border-red-DEFAULT/30 p-8">
            <h2 className="text-xl font-semibold text-red-DEFAULT mb-6">
              Danger Zone
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-dark dark:text-white">
                    Reset All Settings
                  </h3>
                  <p className="text-sm text-dark-5 dark:text-dark-6">
                    Reset all settings to their default values. This action
                    cannot be undone.
                  </p>
                </div>
                <button
                  onClick={resetSettings}
                  className="bg-red-DEFAULT text-white px-4 py-2 rounded-lg hover:bg-red-dark transition-colors font-medium"
                >
                  Reset Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
