"use client";

import { useState, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { DashboardLayout } from "@/components/Layouts/DashboardLayout";

export default function ProfilePage() {
  const { signedIn } = useAuth();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Profile state
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "Arshdeep",
    email: "arshdeep@kgp",
    bio: "5G Network Engineer passionate about telecommunications and network simulation.",
    location: "Kharagpur, India",
    phone: "+91 9876543210",
    title: "Senior Network Engineer",
    company: "IIT Kharagpur",
  });

  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [tempProfileData, setTempProfileData] = useState(profileData);

  // Redirect if not signed in
  if (!signedIn) {
    router.replace("/");
    return null;
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = () => {
    setTempProfileData(profileData);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setTempProfileData(profileData);
    setIsEditing(false);
  };

  const handleSave = () => {
    setProfileData(tempProfileData);
    setIsEditing(false);
    // Profile saved (integrate with your backend API)
    alert("Profile updated successfully!");
  };

  const handleInputChange = (field: string, value: string) => {
    setTempProfileData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <DashboardLayout>
      <div className="bg-gray-1 dark:bg-[#020d1a] min-h-screen p-6">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-heading-3 font-bold text-dark dark:text-white mb-2">
              Profile Settings
            </h1>
            <p className="text-dark-5 dark:text-dark-6">
              Manage your personal information and account preferences
            </p>
          </div>

          {/* Main Profile Card */}
          <div className="bg-white dark:bg-dark-2 rounded-2xl shadow-card p-8">
            {/* Profile Header */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
              {/* Profile Image */}
              <div className="relative">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-white font-bold text-2xl overflow-hidden">
                  {profileImage ? (
                    <Image
                      src={profileImage}
                      alt="Profile"
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    profileData.name.charAt(0)
                  )}
                </div>

                {isEditing && (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute -bottom-2 -right-2 bg-primary text-white rounded-full p-2 hover:bg-primary/90 transition-colors"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </button>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              {/* Basic Info */}
              <div className="flex-1">
                {isEditing ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={tempProfileData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      className="text-heading-5 font-bold bg-transparent border-b-2 border-primary focus:outline-none text-dark dark:text-white w-full"
                      placeholder="Full Name"
                    />
                    <input
                      type="email"
                      value={tempProfileData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      className="text-lg bg-transparent border-b border-gray-3 dark:border-gray-6 focus:outline-none text-dark-5 dark:text-dark-6 w-full"
                      placeholder="Email"
                    />
                  </div>
                ) : (
                  <div>
                    <h2 className="text-heading-5 font-bold text-dark dark:text-white mb-1">
                      {profileData.name}
                    </h2>
                    <p className="text-lg text-dark-5 dark:text-dark-6 mb-2">
                      {profileData.email}
                    </p>
                    <p className="text-dark-4 dark:text-gray-1">
                      {profileData.title} at {profileData.company}
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                {isEditing ? (
                  <>
                    <button
                      onClick={handleSave}
                      className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors font-medium"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={handleCancel}
                      className="border border-gray-3 dark:border-gray-6 text-dark dark:text-white px-6 py-2 rounded-lg hover:bg-gray-2 dark:hover:bg-dark-3 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    onClick={handleEdit}
                    className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors font-medium"
                  >
                    Edit Profile
                  </button>
                )}
              </div>
            </div>

            <hr className="border-stroke dark:border-dark-3 mb-8" />

            {/* Detailed Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Personal Information */}
              <div>
                <h3 className="text-xl font-semibold text-dark dark:text-white mb-6">
                  Personal Information
                </h3>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-dark-4 dark:text-gray-1 mb-2">
                      Bio
                    </label>
                    {isEditing ? (
                      <textarea
                        value={tempProfileData.bio}
                        onChange={(e) =>
                          handleInputChange("bio", e.target.value)
                        }
                        rows={3}
                        className="w-full border border-stroke dark:border-dark-3 rounded-lg px-4 py-3 bg-transparent text-dark dark:text-white focus:border-primary focus:outline-none resize-none"
                        placeholder="Tell us about yourself..."
                      />
                    ) : (
                      <p className="text-dark-5 dark:text-dark-6 leading-relaxed">
                        {profileData.bio}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-4 dark:text-gray-1 mb-2">
                      Location
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={tempProfileData.location}
                        onChange={(e) =>
                          handleInputChange("location", e.target.value)
                        }
                        className="w-full border border-stroke dark:border-dark-3 rounded-lg px-4 py-3 bg-transparent text-dark dark:text-white focus:border-primary focus:outline-none"
                        placeholder="Your location"
                      />
                    ) : (
                      <p className="text-dark-5 dark:text-dark-6">
                        {profileData.location}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-4 dark:text-gray-1 mb-2">
                      Phone
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={tempProfileData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        className="w-full border border-stroke dark:border-dark-3 rounded-lg px-4 py-3 bg-transparent text-dark dark:text-white focus:border-primary focus:outline-none"
                        placeholder="Your phone number"
                      />
                    ) : (
                      <p className="text-dark-5 dark:text-dark-6">
                        {profileData.phone}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Professional Information */}
              <div>
                <h3 className="text-xl font-semibold text-dark dark:text-white mb-6">
                  Professional Information
                </h3>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-dark-4 dark:text-gray-1 mb-2">
                      Job Title
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={tempProfileData.title}
                        onChange={(e) =>
                          handleInputChange("title", e.target.value)
                        }
                        className="w-full border border-stroke dark:border-dark-3 rounded-lg px-4 py-3 bg-transparent text-dark dark:text-white focus:border-primary focus:outline-none"
                        placeholder="Your job title"
                      />
                    ) : (
                      <p className="text-dark-5 dark:text-dark-6">
                        {profileData.title}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-4 dark:text-gray-1 mb-2">
                      Company
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={tempProfileData.company}
                        onChange={(e) =>
                          handleInputChange("company", e.target.value)
                        }
                        className="w-full border border-stroke dark:border-dark-3 rounded-lg px-4 py-3 bg-transparent text-dark dark:text-white focus:border-primary focus:outline-none"
                        placeholder="Your company"
                      />
                    ) : (
                      <p className="text-dark-5 dark:text-dark-6">
                        {profileData.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-4 dark:text-gray-1 mb-2">
                      Member Since
                    </label>
                    <p className="text-dark-5 dark:text-dark-6">
                      {new Date().toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Account Actions */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-dark-2 rounded-xl p-6 shadow-card">
              <h3 className="text-lg font-semibold text-dark dark:text-white mb-3">
                Account Security
              </h3>
              <p className="text-dark-5 dark:text-dark-6 mb-4">
                Manage your password and security settings
              </p>
              <button className="text-primary hover:text-primary/80 font-medium">
                Change Password →
              </button>
            </div>

            <div className="bg-white dark:bg-dark-2 rounded-xl p-6 shadow-card">
              <h3 className="text-lg font-semibold text-dark dark:text-white mb-3">
                Data Export
              </h3>
              <p className="text-dark-5 dark:text-dark-6 mb-4">
                Download your data and activity history
              </p>
              <button className="text-primary hover:text-primary/80 font-medium">
                Export Data →
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
