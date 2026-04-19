"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { motion } from "framer-motion";

interface Step {
  id: number;
  label: string;
  status: "complete" | "current" | "upcoming";
}

interface StepTrackerProps {
  steps: readonly Step[];
}

export default function StepTracker({ steps }: StepTrackerProps) {
  return (
    <div className="flex flex-col space-y-4">
      {steps.map((step, index) => (
        <motion.div
          key={step.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-start gap-4"
        >
          <div className="mt-1">
            {step.status === "complete" ? (
              <CheckCircle2 className="h-6 w-6 text-primary" />
            ) : step.status === "current" ? (
              <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-primary/20">
                <div className="h-2 w-2 rounded-full bg-primary" />
              </div>
            ) : (
              <Circle className="h-6 w-6 text-muted-foreground" />
            )}
          </div>
          <div className="flex flex-col">
            <span
              className={`text-sm font-medium ${
                step.status === "current" ? "text-primary" : "text-foreground"
              }`}
            >
              Step {step.id}
            </span>
            <span className="text-base text-muted-foreground">{step.label}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
