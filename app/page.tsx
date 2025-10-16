"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Features from "@/components/features"
import Versions from "@/components/versions"
import Foundation from "@/components/foundation"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Features />
      <Versions />
      <Foundation />
      <Footer />
    </main>
  )
}
