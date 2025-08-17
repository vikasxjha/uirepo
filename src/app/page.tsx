"use client";

import { useState } from "react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Components");
  const [isDarkMode, setIsDarkMode] = useState(false);

  const categories = [
    "All Components",
    "Buttons",
    "Cards",
    "Forms",
    "Navigation",
    "Loaders",
    "Heroes",
  ];

  const components = [
    {
      name: "Gradient Button",
      category: "Buttons",
      likes: 124,
      code: "button { background: linear-gradient(45deg, #blue, #purple); }",
    },
    {
      name: "Hero Card",
      category: "Cards",
      likes: 89,
      code: "div { background: white; border-radius: 8px; }",
    },
    {
      name: "Search Input",
      category: "Forms",
      likes: 67,
      code: "input { border: 2px solid #blue; }",
    },
    {
      name: "Navbar",
      category: "Navigation",
      likes: 156,
      code: "nav { display: flex; align-items: center; }",
    },
    {
      name: "Pricing Card",
      category: "Cards",
      likes: 203,
      code: "div { padding: 2rem; text-align: center; }",
    },
    {
      name: "Login Form",
      category: "Forms",
      likes: 91,
      code: "form { max-width: 400px; margin: 0 auto; }",
    },
  ];

  const filteredComponents = components.filter(
    (component) =>
      (selectedCategory === "All Components" ||
        component.category === selectedCategory) &&
      (searchQuery === "" ||
        component.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is handled by the filter above
  };

  const copyToClipboard = async (code: string, componentName: string) => {
    try {
      await navigator.clipboard.writeText(code);
      alert(`Code for ${componentName} copied to clipboard!`);
    } catch (err) {
      console.error("Failed to copy: ", err);
      alert("Failed to copy code");
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode
          ? "dark bg-gray-900"
          : "bg-gradient-to-br from-blue-50 to-purple-50"
      } p-8`}
    >
      {/* Header */}
      <header
        className={`sticky top-0 z-50 mb-8 backdrop-blur-lg rounded-lg shadow-lg p-4 ${
          isDarkMode ? "bg-gray-800/80" : "bg-white/80"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">UI</span>
            </div>
            <h1
              className={`text-xl font-bold ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              UI Gallery
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <form
              onSubmit={handleSearch}
              className="flex items-center space-x-2"
            >
              <input
                type="text"
                placeholder="Search components..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-300 text-gray-900"
                }`}
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Search
              </button>
            </form>
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode
                  ? "bg-gray-700 text-yellow-400 hover:bg-gray-600"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
              title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
            >
              {isDarkMode ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div
            className={`rounded-lg shadow-lg p-6 ${
              isDarkMode ? "bg-gray-800" : "bg-white"
            }`}
          >
            <h2
              className={`font-semibold mb-4 ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Categories
            </h2>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    selectedCategory === category
                      ? "bg-blue-600 text-white"
                      : isDarkMode
                      ? "text-gray-300 hover:bg-gray-700 hover:text-white"
                      : "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Content */}
        <div className="lg:col-span-3">
          {/* Hero Section */}
          <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-12 text-center mb-8">
            <div className="flex justify-center mb-6">
              <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Discover, Preview &{" "}
              <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                Copy
              </span>{" "}
              Animated UI
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              A comprehensive collection of modern, animated web components with
              clean, reusable code snippets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setSelectedCategory("All Components")}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Browse Components
              </button>
              <button
                onClick={() => window.open("https://github.com", "_blank")}
                className="border border-white/30 text-white px-8 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
              >
                View on GitHub
              </button>
            </div>
          </section>

          {/* Component Grid */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2
                className={`text-2xl font-bold ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                {selectedCategory === "All Components"
                  ? "Popular Components"
                  : selectedCategory}
              </h2>
              <p
                className={`text-sm ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {filteredComponents.length} components found
              </p>
            </div>

            {filteredComponents.length === 0 ? (
              <div
                className={`text-center py-12 ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                <p className="text-lg mb-2">No components found</p>
                <p>
                  Try adjusting your search or selecting a different category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredComponents.map((component) => (
                  <div
                    key={component.name}
                    className={`rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                      isDarkMode ? "bg-gray-800" : "bg-white"
                    }`}
                  >
                    <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center group">
                      <div className="w-16 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg group-hover:scale-110 transition-transform"></div>
                    </div>
                    <div className="p-4">
                      <h3
                        className={`font-semibold mb-1 ${
                          isDarkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {component.name}
                      </h3>
                      <p
                        className={`text-sm mb-3 ${
                          isDarkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        {component.category}
                      </p>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs flex items-center ${
                            isDarkMode ? "text-gray-400" : "text-gray-500"
                          }`}
                        >
                          <span className="mr-1">❤️</span> {component.likes}
                        </span>
                        <button
                          onClick={() =>
                            copyToClipboard(component.code, component.name)
                          }
                          className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-200 transition-colors dark:bg-blue-900 dark:text-blue-300 dark:hover:bg-blue-800"
                        >
                          Copy Code
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
