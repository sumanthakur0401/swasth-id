import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/lib/auth-context"
import { ThemeProvider } from "@/lib/theme-context"
import { ThemeSwitcher } from "@/components/theme-switcher"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Swasth ID - Modern Healthcare Platform",
  description: "A modern, production-ready healthcare web application",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <AuthProvider>
          <ThemeProvider>
            {children}
            <ThemeSwitcher />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
