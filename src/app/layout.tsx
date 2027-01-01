import type React from "react"
import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "MovieApp - Watch Movies, Series & TV Shows for Free",
  description:
    "Watch trailers and stream movies, series, and TV shows for free. Built with React Native, featuring TMDB API integration, personalized recommendations, and seamless watchlist management.",
  keywords: "movie app, free movies, tv shows, series, trailers, react native, tmdb api, watchlist, mobile app",
  authors: [{ name: "Satyam Yadav" }],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "MovieApp - Watch Movies, Series & TV Shows for Free",
    description: "Watch trailers and stream movies, series, and TV shows for free with our React Native app.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.className} ${poppins.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
