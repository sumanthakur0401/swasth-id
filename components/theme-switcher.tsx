"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Palette } from "lucide-react"
import { useTheme } from "@/lib/theme-context"

const themeNames = {
  default: "Pastel",
  green: "Nature",
  dark: "Night",
  gray: "Minimal",
}

export function ThemeSwitcher() {
  const { theme, cycleTheme } = useTheme()

  return (
    <motion.button
      onClick={cycleTheme}
      className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <Palette className="w-6 h-6" />
      
    </motion.button>
  )
}
