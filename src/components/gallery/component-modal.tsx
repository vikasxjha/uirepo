"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Heart, Download, Code, Eye } from "lucide-react";
import { UIComponent } from "@/types";
import { copyToClipboard } from "@/lib/utils";
import toast from "react-hot-toast";

interface ComponentModalProps {
  component: UIComponent | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ComponentModal({
  component,
  isOpen,
  onClose,
}: ComponentModalProps) {
  if (!component) return null;

  const handleCopyCode = async () => {
    const code = component.code.react || component.code.html || "";
    const success = await copyToClipboard(code);

    if (success) {
      toast.success("Code copied to clipboard!");
    } else {
      toast.error("Failed to copy code");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 z-50 overflow-hidden rounded-lg bg-white shadow-xl dark:bg-gray-900 md:inset-8 lg:inset-16"
          >
            <div className="flex h-full flex-col">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {component.name}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {component.description}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex flex-1 overflow-hidden">
                {/* Preview */}
                <div className="flex-1 flex flex-col">
                  <div className="border-b border-gray-200 p-4 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        Live Preview
                      </h3>
                      <div className="flex space-x-2">
                        <button
                          onClick={handleCopyCode}
                          className="flex items-center space-x-2 rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
                        >
                          <Copy className="h-4 w-4" />
                          <span>Copy Code</span>
                        </button>
                        <button className="flex items-center space-x-2 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                          <Heart className="h-4 w-4" />
                          <span>Like</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 p-8 flex items-center justify-center">
                    <component.preview.component />
                  </div>
                </div>

                {/* Code */}
                <div className="w-1/2 border-l border-gray-200 dark:border-gray-700">
                  <div className="border-b border-gray-200 p-4 dark:border-gray-700">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      Code
                    </h3>
                  </div>
                  <div className="h-full overflow-auto p-4">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
                      <code>
                        {component.code.react ||
                          component.code.html ||
                          "No code available"}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-4 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex space-x-4 text-sm text-gray-600 dark:text-gray-400">
                    <span>Framework: {component.framework}</span>
                    <span>Difficulty: {component.difficulty}</span>
                    <span>
                      Accessibility: {component.accessibilityScore}/100
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                    <span className="flex items-center space-x-1">
                      <Heart className="h-4 w-4" />
                      <span>{component.likes}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Download className="h-4 w-4" />
                      <span>{component.downloads}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
