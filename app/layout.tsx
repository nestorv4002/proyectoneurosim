import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "NeuroSim - Simulacros que entrenan tu mente",
  description:
    "NeuroSim: Simulacros de admisión universitaria que entrenan tu mente. 70 preguntas por especialidad con retroalimentación detallada y fuentes académicas para tu preparación universitaria.",
  keywords: [
    "NeuroSim",
    "simulacro",
    "admisión",
    "universidad",
    "examen",
    "educación",
    "psicología",
    "ingeniería",
    "contabilidad",
    "entrenar mente",
  ],
  authors: [{ name: "NeuroSim" }],
  creator: "NeuroSim",
  publisher: "NeuroSim",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://cao-simulacro.vercel.app"),
  openGraph: {
    title: "NeuroSim - Simulacros que entrenan tu mente",
    description:
      "Prepárate para tu examen de admisión universitaria con NeuroSim. Simulacros completos de 70 preguntas por especialidad que entrenan tu mente.",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuroSim - Simulacros que entrenan tu mente",
    description: "Simulacros de admisión universitaria que entrenan tu mente para el éxito académico",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "tu-codigo-de-verificacion-google",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
