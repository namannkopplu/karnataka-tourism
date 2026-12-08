import React from "react"
import type { Metadata } from "next"
import "./styles.css"
import { SupabaseAuthProvider } from "@/components/SupabaseAuthProvider"

const title = "Karnataka — Find your kind of journey"
const description =
  "Discover real attractions across all 31 Karnataka districts and plan a thoughtful regional journey."

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div id="root" tabIndex={-1}>
          <SupabaseAuthProvider>{children}</SupabaseAuthProvider>
        </div>
      </body>
    </html>
  )
}
