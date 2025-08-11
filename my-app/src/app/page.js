"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, Toaster } from "react-hot-toast";

export default function TimeLimitedUrlGenerator() {
  const [formData, setFormData] = useState({
    user_id: "",
    Name: "",
    ttl: 10,
  });
  const [generatedUrl, setGeneratedUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Check for user's preferred color scheme
  useEffect(() => {
    if (typeof window !== "undefined") {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setDarkMode(isDark);
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "ttl" ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const payload = {
        payload: {
          user_id: formData.user_id,
          Name: formData.Name,
        },
        ttl: formData.ttl,
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/link`,
        payload
      );
  
      setGeneratedUrl(response?.data?.url);
      toast.success("URL generated successfully!");
    } catch (error) {
      console.error("Error generating URL:", error);
      toast.error(
        error.response?.data?.message ||
          "Failed to generate URL. Please try again."
      );
    } finally {
      setIsLoading(false);
      setCopied(false);
    }
  };

  const copyToClipboard = () => {
    if (!generatedUrl) return;
    navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    toast.success("URL copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-gray-900 text-gray-100"
          : "bg-gradient-to-br from-blue-50 to-purple-50 text-gray-900"
      }`}
    >
      {/* Simplified Navigation Bar */}
      <nav className={`${darkMode ? "bg-gray-800" : "bg-white"} shadow-sm`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span
                className={`text-xl font-bold ${
                  darkMode ? "text-purple-400" : "text-purple-600"
                }`}
              >
                URL Shortener
              </span>
            </div>
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-full ${
                darkMode
                  ? "text-yellow-300 hover:bg-gray-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {darkMode ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      <Toaster
        position="top-right"
        toastOptions={{
          className: "",
          style: {
            background: darkMode ? "#374151" : "#fff",
            color: darkMode ? "#fff" : "#374151",
          },
        }}
      />

      <main className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1
            className={`text-3xl font-bold mb-2 ${
              darkMode ? "text-purple-300" : "text-purple-700"
            }`}
          >
            Time-Limited URL Generator
          </h1>
          <p
            className={`text-lg ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Create secure, expiring links for temporary access
          </p>
        </div>

        <div
          className={`rounded-xl overflow-hidden shadow-lg ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <div className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="user_id"
                    className={`block text-sm font-medium mb-1 ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    User ID
                  </label>
                  <input
                    type="text"
                    id="user_id"
                    name="user_id"
                    value={formData.user_id}
                    onChange={handleInputChange}
                    placeholder="123"
                    required
                    className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-offset-2 transition ${
                      darkMode
                        ? "bg-gray-700 border-gray-600 focus:ring-purple-500 focus:border-purple-500 text-white"
                        : "border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                    }`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="Name"
                    className={`block text-sm font-medium mb-1 ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="Name"
                    name="Name"
                    value={formData.Name}
                    onChange={handleInputChange}
                    placeholder="Aniket Gupta"
                    required
                    className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-offset-2 transition ${
                      darkMode
                        ? "bg-gray-700 border-gray-600 focus:ring-purple-500 focus:border-purple-500 text-white"
                        : "border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                    }`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="ttl"
                  className={`block text-sm font-medium mb-1 ${
                    darkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Expiration Time (minutes)
                </label>
                <select
                  id="ttl"
                  name="ttl"
                  value={formData.ttl}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-offset-2 transition ${
                    darkMode
                      ? "bg-gray-700 border-gray-600 focus:ring-purple-500 focus:border-purple-500 text-white"
                      : "border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                  }`}
                >
                  <option value="10">10 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="1440">1 day</option>
                  <option value="10080">1 week</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition ${
                    isLoading ? "opacity-70 cursor-not-allowed" : ""
                  } ${darkMode ? "focus:ring-offset-gray-800" : ""}`}
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Generating...
                    </>
                  ) : (
                    "Generate URL"
                  )}
                </button>
              </div>
            </form>

            {generatedUrl && (
              <div
                className={`mt-8 p-6 rounded-lg border ${
                  darkMode
                    ? "bg-gray-700 border-gray-600"
                    : "bg-gradient-to-r from-purple-50 to-blue-50 border-purple-100"
                }`}
              >
                <h2
                  className={`text-lg font-medium mb-4 ${
                    darkMode ? "text-purple-300" : "text-purple-700"
                  }`}
                >
                  Your Temporary URL
                </h2>

                <div className="flex items-center mb-4">
                  <input
                    type="text"
                    readOnly
                    value={generatedUrl}
                    className={`flex-grow px-4 py-2 border rounded-l-md text-sm truncate ${
                      darkMode
                        ? "bg-gray-800 border-gray-600 text-white"
                        : "bg-white border-gray-300 text-gray-700"
                    }`}
                  />
                  <button
                    onClick={copyToClipboard}
                    className={`px-4 py-2 rounded-r-md text-sm font-medium transition ${
                      darkMode
                        ? "bg-purple-600 text-white hover:bg-purple-700"
                        : "bg-purple-600 text-white hover:bg-purple-700"
                    }`}
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>

                <div
                  className={`text-sm space-y-1 ${
                    darkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  <p>
                    <span className="font-medium">User ID:</span>{" "}
                    {formData.user_id}
                  </p>
                  <p>
                    <span className="font-medium">Name:</span> {formData.Name}
                  </p>
                  <p>
                    <span className="font-medium">Expires in:</span>{" "}
                    {formData.ttl} minutes
                  </p>
                </div>

                <div
                  className={`mt-4 pt-4 border-t ${
                    darkMode ? "border-gray-600" : "border-purple-200"
                  }`}
                >
                  <p
                    className={`text-xs ${
                      darkMode ? "text-purple-400" : "text-purple-600"
                    }`}
                  >
                    This link will automatically expire after the specified time
                    period.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          className={`mt-8 text-center text-sm ${
            darkMode ? "text-gray-400" : "text-gray-500"
          }`}
        >
          <p>Secure URL Generator • {new Date().getFullYear()}</p>
        </div>
      </main>
    </div>
  );
}
