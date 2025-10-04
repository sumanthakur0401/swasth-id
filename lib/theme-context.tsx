"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type Theme = "default" | "green" | "dark" | "gray"

interface ThemeContextType {
  theme: Theme
  cycleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

const themes: Theme[] = ["default", "green", "dark", "gray"]

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("default")

  useEffect(() => {
    // Load theme from localStorage
    const storedTheme = localStorage.getItem("swasth-theme") as Theme
    if (storedTheme && themes.includes(storedTheme)) {
      setTheme(storedTheme)
      document.documentElement.setAttribute("data-theme", storedTheme)
    }
  }, [])

  const cycleTheme = () => {
    const currentIndex = themes.indexOf(theme)
    const nextIndex = (currentIndex + 1) % themes.length
    const nextTheme = themes[nextIndex]
    setTheme(nextTheme)
    localStorage.setItem("swasth-theme", nextTheme)
    document.documentElement.setAttribute("data-theme", nextTheme)
  }

  return <ThemeContext.Provider value={{ theme, cycleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
