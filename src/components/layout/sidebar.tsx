"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MousePointer,
  Layout,
  Code,
  Search,
  Navigation,
  ChevronRight,
  CreditCard,
  BarChart,
  Tag,
  Link,
  Sidebar as SidebarIcon,
} from "lucide-react";
import { ComponentCategory, FilterOptions } from "@/types";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
}

const categories: Array<{
  id: ComponentCategory;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "buttons", name: "Buttons", icon: MousePointer },
  { id: "hero-sections", name: "Hero Sections", icon: Layout },
  { id: "navigation", name: "Navigation", icon: Navigation },
  { id: "cards", name: "Cards", icon: CreditCard },
  { id: "forms", name: "Form Inputs", icon: Code },
  { id: "loaders", name: "Loaders", icon: BarChart },
  { id: "search-bars", name: "Search Bars", icon: Search },
  { id: "breadcrumbs", name: "Breadcrumbs", icon: ChevronRight },
  { id: "progress", name: "Progress", icon: BarChart },
  { id: "tags", name: "Tags", icon: Tag },
  { id: "links", name: "Links", icon: Link },
  { id: "sidebars", name: "Sidebars", icon: SidebarIcon },
];

export function Sidebar({
  isOpen,
  onClose,
  filters,
  onFiltersChange,
}: SidebarProps) {
  const handleCategoryClick = (category: ComponentCategory) => {
    onFiltersChange({ ...filters, category });
    onClose(); // Close sidebar on mobile after selection
  };

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -320 }}
        animate={{ x: isOpen ? 0 : -320 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-xl dark:bg-gray-900 lg:relative lg:z-auto lg:translate-x-0 lg:shadow-none",
          isOpen ? "block" : "hidden lg:block"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700 lg:hidden">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Categories
            </h2>
            <button
              onClick={onClose}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Categories */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                COMPONENT CATEGORIES
              </h3>

              <motion.button
                whileHover={{ x: 4 }}
                onClick={() => handleCategoryClick("all" as ComponentCategory)}
                className={cn(
                  "flex w-full items-center space-x-3 rounded-lg px-3 py-2 text-left transition-colors",
                  filters.category === "all"
                    ? "bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300"
                    : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                )}
              >
                <Layout className="h-5 w-5" />
                <span className="font-medium">All Components</span>
                <span className="ml-auto text-xs text-gray-500">500+</span>
              </motion.button>

              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ x: 4 }}
                  onClick={() => handleCategoryClick(category.id)}
                  className={cn(
                    "flex w-full items-center space-x-3 rounded-lg px-3 py-2 text-left transition-colors",
                    filters.category === category.id
                      ? "bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300"
                      : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                  )}
                >
                  <category.icon className="h-5 w-5" />
                  <span className="font-medium">{category.name}</span>
                  <span className="ml-auto text-xs text-gray-500">
                    {Math.floor(Math.random() * 50) + 10}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Filters */}
            <div className="mt-8 space-y-4">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                FILTERS
              </h3>

              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Framework
                </label>
                <select
                  value={filters.framework}
                  onChange={(e) =>
                    onFiltersChange({ ...filters, framework: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                >
                  <option value="all">All Frameworks</option>
                  <option value="react">React</option>
                  <option value="vue">Vue</option>
                  <option value="svelte">Svelte</option>
                  <option value="html-css">HTML/CSS</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Difficulty
                </label>
                <select
                  value={filters.difficulty}
                  onChange={(e) =>
                    onFiltersChange({ ...filters, difficulty: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                >
                  <option value="all">All Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Style
                </label>
                <select
                  value={filters.style}
                  onChange={(e) =>
                    onFiltersChange({ ...filters, style: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                >
                  <option value="all">All Styles</option>
                  <option value="minimal">Minimal</option>
                  <option value="glassmorphism">Glassmorphism</option>
                  <option value="neumorphism">Neumorphism</option>
                  <option value="gradient">Gradients</option>
                  <option value="3d">3D Effects</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
