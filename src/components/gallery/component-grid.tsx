"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  Copy,
  Heart,
  Download,
  Star,
  ExternalLink,
  Search,
} from "lucide-react";
import { FilterOptions, UIComponent } from "@/types";
import { ComponentModal } from "./component-modal";
import { copyToClipboard } from "@/lib/utils";
import toast from "react-hot-toast";

interface ComponentGridProps {
  filters: FilterOptions;
}

// Mock data for demonstration
const mockComponents: UIComponent[] = [
  {
    id: "1",
    name: "Gradient Button",
    description:
      "A beautiful animated button with gradient background and hover effects",
    category: "buttons",
    tags: ["gradient", "hover", "animation"],
    difficulty: "beginner",
    framework: "react",
    hasAnimation: true,
    isResponsive: true,
    accessibilityScore: 95,
    code: {
      react: `
const GradientButton = () => {
  return (
    <button className="group relative px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105">
      <span className="relative z-10">Click Me</span>
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </button>
  )
}
      `,
    },
    preview: {
      component: () => (
        <button className="group relative px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105">
          <span className="relative z-10">Click Me</span>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>
      ),
    },
    createdAt: "2024-01-15",
    updatedAt: "2024-01-15",
    author: "UI Team",
    likes: 124,
    downloads: 1200,
  },
  // Add more mock components here...
];

export function ComponentGrid({ filters }: ComponentGridProps) {
  const [components, setComponents] = useState<UIComponent[]>([]);
  const [selectedComponent, setSelectedComponent] =
    useState<UIComponent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setComponents(mockComponents);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredComponents = components.filter((component) => {
    if (
      filters.search &&
      !component.name.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false;
    }
    if (filters.category !== "all" && component.category !== filters.category) {
      return false;
    }
    if (
      filters.framework !== "all" &&
      component.framework !== filters.framework
    ) {
      return false;
    }
    if (
      filters.difficulty !== "all" &&
      component.difficulty !== filters.difficulty
    ) {
      return false;
    }
    return true;
  });

  const handleCopyCode = async (component: UIComponent) => {
    const code = component.code.react || component.code.html || "";
    const success = await copyToClipboard(code);

    if (success) {
      toast.success("Code copied to clipboard!");
    } else {
      toast.error("Failed to copy code");
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 dark:bg-gray-700 h-48 rounded-lg mb-4" />
              <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded mb-2" />
              <div className="bg-gray-200 dark:bg-gray-700 h-3 rounded w-2/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {filters.category === "all"
                ? "All Components"
                : `${filters.category} Components`}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {filteredComponents.length} components found
            </p>
          </div>

          <select
            value={filters.sortBy}
            onChange={(e) => {
              // This would typically be handled by the parent component
              console.log("Sort by:", e.target.value);
            }}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          >
            <option value="newest">Newest</option>
            <option value="popular">Most Popular</option>
            <option value="trending">Trending</option>
            <option value="alphabetical">A-Z</option>
          </select>
        </div>
      </div>

      {/* Component Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence>
          {filteredComponents.map((component) => (
            <motion.div
              key={component.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-all duration-300 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
            >
              {/* Preview */}
              <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center p-4">
                <component.preview.component />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedComponent(component)}
                    className="flex items-center justify-center w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30"
                  >
                    <Eye className="w-5 h-5" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleCopyCode(component)}
                    className="flex items-center justify-center w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30"
                  >
                    <Copy className="w-5 h-5" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex items-center justify-center w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30"
                  >
                    <Heart className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                    {component.name}
                  </h3>
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <Star className="w-3 h-3 fill-current text-yellow-400" />
                    <span>{component.accessibilityScore}</span>
                  </div>
                </div>

                <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                  {component.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {component.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded dark:bg-blue-900/30 dark:text-blue-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <span className="flex items-center space-x-1">
                      <Heart className="w-3 h-3" />
                      <span>{component.likes}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Download className="w-3 h-3" />
                      <span>{component.downloads}</span>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredComponents.length === 0 && !loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No components found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search or filters to find what you&apos;re
            looking for.
          </p>
        </motion.div>
      )}

      {/* Component Modal */}
      <ComponentModal
        component={selectedComponent}
        isOpen={!!selectedComponent}
        onClose={() => setSelectedComponent(null)}
      />
    </div>
  );
}
