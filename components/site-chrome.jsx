"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import SiteFooter from "@/components/site-footer"
import SiteHeader from "@/components/site-header"

export default function SiteChrome({ children }) {
  const pathname = usePathname()
  const isStandaloneLinksPage = pathname === "/links"

  useEffect(() => {
    function trackContactClick(event) {
      const link = event.target.closest?.("a")
      if (!link) return

      const href = link.href
      const isContactLink =
        href.startsWith("tel:") ||
        href.startsWith("mailto:") ||
        href.includes("wa.me/") ||
        href.includes("api.whatsapp.com/")

      if (isContactLink) {
        window.fbq?.("track", "Contact")
      }
    }

    document.addEventListener("click", trackContactClick)
    return () => document.removeEventListener("click", trackContactClick)
  }, [])

  return (
    <>
      {!isStandaloneLinksPage && <SiteHeader />}
      {children}
      {!isStandaloneLinksPage && <SiteFooter />}
    </>
  )
}
