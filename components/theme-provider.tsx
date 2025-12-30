"use client"

import { createContext, useContext, useEffect, useState } from "react"

const ThemeContext = createContext<{
  theme: "light" | "dark"
  toggleTheme: () => void
} | null>(null)

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null)

  useEffect(() => {
    // Always default to light mode, but respect user's saved preference
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null
    const initialTheme = savedTheme || "light"
    
    setTheme(initialTheme)
    applyTheme(initialTheme)
  }, [])

  const applyTheme = (newTheme: "light" | "dark") => {
    const htmlElement = document.documentElement
    
    if (newTheme === "dark") {
      htmlElement.classList.add("dark")
    } else {
      htmlElement.classList.remove("dark")
    }
    
    localStorage.setItem("theme", newTheme)
    setTheme(newTheme)
  }

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark"
    applyTheme(newTheme)
  }

  if (theme === null) return null

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            // Always remove dark mode class by default (light mode)
            document.documentElement.classList.remove('dark')
            
            // Only apply dark mode if user has explicitly saved it
            if (localStorage.getItem('theme') === 'dark') {
              document.documentElement.classList.add('dark')
            }
          `,
        }}
      />
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        {children}
      </ThemeContext.Provider>
    </>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return context
}
