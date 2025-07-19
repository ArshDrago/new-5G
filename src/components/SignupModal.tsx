"use client";

import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import Signin from "@/components/Auth/Signin";

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SignupModal({ isOpen, onClose }: SignupModalProps) {
  const { signedIn } = useAuth();

  // Close modal when user gets authenticated
  useEffect(() => {
    if (signedIn && isOpen) {
      onClose();
    }
  }, [signedIn, isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-in fade-in duration-200">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      {/* Modal */}
      <div className="relative mx-4 w-full max-w-md rounded-2xl bg-white dark:bg-dark-2 p-8 shadow-2xl animate-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-2 dark:bg-dark-3 text-dark-4 dark:text-dark-6 transition-colors hover:bg-gray-3 dark:hover:bg-dark-4 hover:text-dark dark:hover:text-white"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Modal Header */}
        <div className="mb-6 text-center">
          <h2 className="text-heading-5 font-bold text-dark dark:text-white mb-2">
            Ready to Get Started?
          </h2>
          <p className="text-dark-5 dark:text-gray-4">
            Access our 5G SA Core and Network Slicing platform
          </p>
        </div>

        {/* Signin Form */}
        <Signin onSuccess={onClose} />
      </div>
    </div>
  );
}
