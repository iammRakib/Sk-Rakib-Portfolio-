"use client";

import { useState } from "react";
import { RotateCcw, ChevronRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface Step {
  low: number;
  high: number;
  mid: number;
  description: string;
  found: boolean;
}

export function AlgoVisualizer() {
  const sortedArray = [3, 7, 12, 19, 24, 31, 45, 58, 64, 72, 88, 95];
  const [target, setTarget] = useState<number>(58);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  // Generate binary search steps dynamically
  function computeSteps(arr: number[], tgt: number): Step[] {
    const steps: Step[] = [];
    let l = 0;
    let r = arr.length - 1;

    steps.push({
      low: l,
      high: r,
      mid: Math.floor((l + r) / 2),
      description: `Initial bounds: low = 0 (val: ${arr[0]}), high = ${r} (val: ${arr[r]}). Searching for ${tgt}.`,
      found: false,
    });

    while (l <= r) {
      const m = Math.floor((l + r) / 2);
      if (arr[m] === tgt) {
        steps.push({
          low: l,
          high: r,
          mid: m,
          description: `Match found! arr[${m}] == ${tgt}. Search terminated in O(log n) time.`,
          found: true,
        });
        break;
      } else if (arr[m] < tgt) {
        steps.push({
          low: l,
          high: r,
          mid: m,
          description: `arr[${m}] (${arr[m]}) < ${tgt}. Target is in right sub-array. Moving low to ${m + 1}.`,
          found: false,
        });
        l = m + 1;
      } else {
        steps.push({
          low: l,
          high: r,
          mid: m,
          description: `arr[${m}] (${arr[m]}) > ${tgt}. Target is in left sub-array. Moving high to ${m - 1}.`,
          found: false,
        });
        r = m - 1;
      }
    }

    if (l > r) {
      steps.push({
        low: l,
        high: r,
        mid: -1,
        description: `Search exhausted: low > high. Target ${tgt} is not present in the array.`,
        found: false,
      });
    }

    return steps;
  }

  const steps = computeSteps(sortedArray, target);
  const currentStep = steps[Math.min(currentStepIndex, steps.length - 1)];

  function handleNext() {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  }

  function handleReset() {
    setCurrentStepIndex(0);
  }

  return (
    <div className="p-6 md:p-8 bg-surface border border-hairline space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-hairline pb-4">
        <div>
          <span className="font-mono text-xs text-ink-faint uppercase tracking-wider">
            Algorithm Sandbox 01
          </span>
          <h3 className="font-display text-2xl text-ink font-normal">
            Binary Search State Machine
          </h3>
          <p className="font-mono text-xs text-ink-muted mt-1">
            Inspired by Java DSA & algorithmic problem solving · Time Complexity: O(log n)
          </p>
        </div>

        {/* Target Selector */}
        <div className="flex items-center gap-2 font-mono text-xs">
          <label htmlFor="target-select" className="text-ink-muted">
            Target:
          </label>
          <select
            id="target-select"
            value={target}
            onChange={(e) => {
              setTarget(Number(e.target.value));
              setCurrentStepIndex(0);
            }}
            className="px-3 py-1.5 bg-canvas border border-hairline text-ink font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
          >
            {sortedArray.map((val) => (
              <option key={val} value={val}>
                {val}
              </option>
            ))}
            <option value={99}>99 (Absent)</option>
          </select>
        </div>
      </div>

      {/* Visual Array Grid */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-ink-muted">
          <span>Array State (Index & Value)</span>
          <span>
            Step {currentStepIndex + 1} of {steps.length}
          </span>
        </div>

        <div className="grid grid-cols-6 sm:grid-cols-12 gap-2">
          {sortedArray.map((val, idx) => {
            const isMid = idx === currentStep.mid;
            const inRange = idx >= currentStep.low && idx <= currentStep.high;
            const isTarget = isMid && currentStep.found;

            return (
              <div
                key={idx}
                className={`flex flex-col items-center justify-center p-2 border transition-all text-center ${
                  isTarget
                    ? "bg-lime border-ink text-ink font-bold shadow-sm"
                    : isMid
                    ? "bg-ink text-canvas border-ink font-semibold"
                    : inRange
                    ? "bg-canvas border-hairline-strong text-ink"
                    : "bg-surface opacity-30 border-hairline text-ink-faint"
                }`}
              >
                <span className="text-[10px] font-mono opacity-60">
                  [{idx}]
                </span>
                <span className="font-mono text-sm">{val}</span>
                {isMid && (
                  <span className="text-[9px] uppercase font-mono tracking-widest mt-1">
                    mid
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Explanation Card */}
      <div className="p-4 bg-canvas border border-hairline space-y-2">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-ink-faint uppercase tracking-wider">
            Current Operation
          </span>
          {currentStep.found && (
            <span className="inline-flex items-center gap-1 text-ink font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-ink" />
              <span>Target Located</span>
            </span>
          )}
        </div>
        <p className="text-sm font-mono text-ink leading-relaxed">
          {currentStep.description}
        </p>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={handleNext}
            disabled={currentStepIndex >= steps.length - 1}
            className="gap-2"
          >
            <span>Next Step</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            onClick={handleReset}
            className="gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </Button>
        </div>

        <span className="font-mono text-xs text-ink-muted hidden sm:inline">
          Pointers: low={currentStep.low}, mid={currentStep.mid}, high={currentStep.high}
        </span>
      </div>
    </div>
  );
}
