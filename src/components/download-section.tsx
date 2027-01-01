"use client"

import { Download, Github } from "lucide-react"
import { useTheme } from "next-themes"

export default function DownloadSection() {
  const { theme } = useTheme()

  return (
    <section
      id="download"
      className="py-20"
      style={{
        background:
          theme === "dark"
            ? "linear-gradient(135deg, rgba(172, 127, 254, 0.1), rgba(147, 51, 234, 0.1))"
            : "#f9fafb",
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <h2
            className="text-3xl sm:text-4xl font-bold font-poppins"
            style={{ color: theme === "dark" ? "#d6c7ff" : "#030014" }}
          >
            Ready to Watch Everything for Free?
          </h2>
          <p className="text-xl" style={{ color: theme === "dark" ? "#9ca4ab" : "#6b7280" }}>
            Download the app now to watch trailers and stream movies, series, and TV shows for free
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
            <a
              href="https://github.com/SimpleCyber/movie-website/releases/download/Movie/movieapp2.apk"
              download="movieapp2.apk"
              className="flex items-center gap-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
              style={{ backgroundColor: "#ac7ffe", color: "white" }}
            >
              <Download className="w-5 h-5" />
              Download APK 2 (Latest)
            </a>

            <a
              href="/movieApp1.apk"
              download="movieApp1.apk"
              className="flex items-center gap-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 border hover:scale-105"
              style={{
                backgroundColor: theme === "dark" ? "#030014" : "#ffffff",
                borderColor: theme === "dark" ? "#221f3d" : "#ac7ffe",
                color: theme === "dark" ? "#d6c7ff" : "#ac7ffe",
              }}
            >
              <Download className="w-5 h-5" />
              Download APK 1
            </a>

            <a
              href="https://github.com/SimpleCyber/Movie-App"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 border"
              style={{
                backgroundColor: theme === "dark" ? "#030014" : "#ffffff",
                borderColor: theme === "dark" ? "#221f3d" : "#ac7ffe",
                color: theme === "dark" ? "#d6c7ff" : "#ac7ffe",
              }}
            >
              <Github className="w-5 h-5" />
              View Source Code
            </a>
          </div>

          <div
            className="rounded-xl p-5 max-w-2xl mx-auto border text-left"
            style={{
              backgroundColor: theme === "dark" ? "rgba(3, 0, 20, 0.5)" : "rgba(255, 255, 255, 0.9)",
              borderColor: theme === "dark" ? "#221f3d" : "#e5e7eb",
            }}
          >
            <h3 className="text-base font-semibold mb-3 font-poppins" style={{ color: "#ac7ffe" }}>
              APK Download Directories
            </h3>
            <div className="space-y-2 text-sm" style={{ color: theme === "dark" ? "#9ca4ab" : "#6b7280" }}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium" style={{ color: theme === "dark" ? "#d6c7ff" : "#030014" }}>
                  APK 2 (Latest):
                </span>
                <a
                  href="https://github.com/SimpleCyber/movie-website/releases/download/Movie/movieapp2.apk"
                  download="movieapp2.apk"
                  className="font-mono hover:underline break-all"
                  style={{ color: "#ac7ffe" }}
                >
                  releases/download/Movie/movieapp2.apk
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium" style={{ color: theme === "dark" ? "#d6c7ff" : "#030014" }}>
                  APK 1:
                </span>
                <a href="/movieApp1.apk" download="movieApp1.apk" className="font-mono hover:underline" style={{ color: "#ac7ffe" }}>
                  public/movieApp1.apk (/movieApp1.apk)
                </a>
              </div>
            </div>
          </div>

          <div
            className="rounded-xl p-6 max-w-2xl mx-auto border"
            style={{
              backgroundColor: theme === "dark" ? "rgba(3, 0, 20, 0.5)" : "rgba(255, 255, 255, 0.9)",
              borderColor: theme === "dark" ? "#221f3d" : "#e5e7eb",
            }}
          >
            <h3 className="text-lg font-semibold mb-3 font-poppins" style={{ color: "#ac7ffe" }}>
              Development Phases
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 text-left">
              <div>
                <h4 className="font-medium mb-2" style={{ color: theme === "dark" ? "#d6c7ff" : "#030014" }}>
                  ✅ Phase 1: Setup & Configuration
                </h4>
                <p className="text-sm" style={{ color: theme === "dark" ? "#9ca4ab" : "#6b7280" }}>
                  Initial setup with Expo and Tailwind integration
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2" style={{ color: theme === "dark" ? "#d6c7ff" : "#030014" }}>
                  ✅ Phase 2: Navigation Setup
                </h4>
                <p className="text-sm" style={{ color: theme === "dark" ? "#9ca4ab" : "#6b7280" }}>
                  Bottom navigation with Home, Search, Saved, Profile
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2" style={{ color: theme === "dark" ? "#d6c7ff" : "#030014" }}>
                  ✅ Phase 3: App Customization
                </h4>
                <p className="text-sm" style={{ color: theme === "dark" ? "#9ca4ab" : "#6b7280" }}>
                  Custom app title, icon, and video integration
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2" style={{ color: theme === "dark" ? "#d6c7ff" : "#030014" }}>
                  ✅ Phase 4: Feature Development
                </h4>
                <p className="text-sm" style={{ color: theme === "dark" ? "#9ca4ab" : "#6b7280" }}>
                  Search, details, save functionality with APIs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
