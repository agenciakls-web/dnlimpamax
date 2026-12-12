"use client"

import { usePathname } from "next/navigation"
import SiteFooter from "@/components/site-footer"
import SiteHeader from "@/components/site-header"

export default function SiteChrome({ children }) {
  const pathname = usePathname()
  const isLinkBio = pathname === "/link-bio"

  return (
    <>
      {!isLinkBio && <SiteHeader />}
      {children}
      {!isLinkBio && <SiteFooter />}
    </>
  )
}
