import localFont from "next/font/local"

// Naqsh brand typefaces (see brand kit "Fonts/Naqsh").
// Display: PP Gatwick · Latin body: 29LT Zeyn · Arabic: RB.
export const displayFont = localFont({
  src: [{ path: "../fonts/PPGatwick-Bold.woff2", weight: "700", style: "normal" }],
  variable: "--font-display",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
})

export const bodyFont = localFont({
  src: [
    { path: "../fonts/Zeyn-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Zeyn-Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
})

export const arabicFont = localFont({
  src: [
    { path: "../fonts/RB-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/RB-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-arabic",
  display: "swap",
  fallback: ["Tahoma", "sans-serif"],
})
