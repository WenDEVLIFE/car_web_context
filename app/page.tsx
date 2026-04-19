"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Zap,
  Settings,
  ShieldCheck,
  BookOpen,
  ChevronRight,
  Cpu,
  Battery
} from "lucide-react";
import GlassCard from "@/components/GlassCard";
import StepTracker from "@/components/StepTracker";
import BydAssistant from "@/components/BydAssistant";

const tutorials = [
  {
    title: "Battery Maintenance",
    icon: <Battery className="h-6 w-6 text-primary" />,
    description: "Learn how to optimize your Blade Battery life and cooling.",
    steps: [
      { id: 1, label: "Check cooling fluid levels", status: "complete" },
      { id: 2, label: "Verify cell balance via App", status: "current" },
      { id: 3, label: "Fast charging protocol", status: "upcoming" },
    ]
  },
  {
    title: "8-in-1 Powertrain",
    icon: <Cpu className="h-6 w-6 text-primary" />,
    description: "Contextual guide for the integrated motor and power module.",
    steps: [
      { id: 1, label: "Drive mode calibration", status: "upcoming" },
    ]
  },
  {
    title: "Safety Systems",
    icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    description: "Ensuring all DiPilot sensors are correctly calibrated.",
    steps: [
      { id: 1, label: "Sensor cleaning", status: "upcoming" },
    ]
  }
] as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-background/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Zap className="h-5 w-5" />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight">BYD INTELLIGENCE</span>
          </div>
          <div className="hidden gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#" className="transition-colors hover:text-primary">Dashboard</a>
            <a href="#" className="transition-colors hover:text-primary">Manuals</a>
            <a href="#" className="transition-colors hover:text-primary">Vehicle Status</a>
          </div>
          <button className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20">
            Connect Vehicle
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 pt-32 pb-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">

          {/* Left Column: Hero & Context */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-heading text-5xl font-bold leading-tight lg:text-6xl">
                Master your <br />
                <span className="text-gradient">BYD Intelligence</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg text-muted-foreground">
                Intelligent tutorials contextualized directly from technical manuals.
                Specialized insights for the **BYD ATTO 2** and e-Platform 3.0 assets.
              </p>

              <div className="mt-10 overflow-hidden rounded-3xl border border-white/5 bg-zinc-900 shadow-2xl">
                <Image
                  src="/hero-car.png"
                  alt="BYD BROOM2X Hero"
                  width={1000}
                  height={600}
                  className="w-full object-cover opacity-80"
                  priority
                />
              </div>
            </motion.div>
          </div>

          {/* Right Column: Tutorial List */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl font-bold">Active Tutorials</h2>
              <span className="text-sm font-medium text-primary">View All</span>
            </div>

            {tutorials.map((tutorial, idx) => (
              <GlassCard key={idx} delay={0.2 + idx * 0.1} className="group relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                      {tutorial.icon}
                    </div>
                    <h3 className="font-heading text-lg font-semibold">{tutorial.title}</h3>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </div>
                <p className="text-sm text-muted-foreground mb-6">{tutorial.description}</p>
                <StepTracker steps={tutorial.steps} />
              </GlassCard>
            ))}

            <BydAssistant />
          </div>
        </div>
      </main>

      {/* Footer / Status bar */}
      <footer className="fixed bottom-0 w-full border-t border-white/5 bg-background/50 backdrop-blur-md px-6 py-3">
        <div className="mx-auto max-w-7xl flex items-center justify-between text-xs font-medium text-zinc-500">
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><div className="h-1.5 w-1.5 rounded-full bg-green-500" /> System Online</span>
            <span>PDF: BYD_BROOM2X.pdf</span>
          </div>
          <div>© 2026 BYD INTELLIGENCE CENTER</div>
        </div>
      </footer>
    </div>
  );
}
