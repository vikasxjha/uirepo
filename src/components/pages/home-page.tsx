"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { ComponentGrid } from "@/components/gallery/component-grid";
import { HeroSection } from "@/components/sections/hero-section";
import { FilterOptions } from "@/types";

export function HomePage() {
  const [filters, setFilters] = useState<FilterOptions>({
    search: "",
    category: "all",
    framework: "all",
    difficulty: "all",
    style: "all",
    sortBy: "newest",
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        filters={filters}
        onFiltersChange={setFilters}
      />

      <div className="flex">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          filters={filters}
          onFiltersChange={setFilters}
        />

        <main className="flex-1 transition-all duration-300">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {filters.category === "all" && filters.search === "" ? (
              <HeroSection />
            ) : null}

            <ComponentGrid filters={filters} />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
