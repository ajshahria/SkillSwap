"use client";

import { useState } from "react";
import { Check, Lock, LockOpen } from "lucide-react";

const steps = [
  { name: "Hire", who: "Client", text: "You pick a proposal and pay for it. The freelancer can start, and the money is held.", funds: "held" },
  { name: "Deliver", who: "Freelancer", text: "The finished work arrives as a link, in the same place as your messages.", funds: "held" },
  { name: "Ask for changes", who: "Client", text: "Not right yet? Say what to fix. The money stays held and the work goes back.", funds: "held" },
  { name: "Approve", who: "Client", text: "You approve the work. Only now is the money released to the freelancer.", funds: "released" },
];

export default function Lifecycle() {
  const [current, setCurrent] = useState(0);
  const released = steps[current].funds === "released";
  const Icon = released ? LockOpen : Lock;
  return (
    <div className="rounded-3xl bg-ink p-5 text-white sm:p-7">
      <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
        <div>
          <p className="text-sm text-slate-300">Example project</p>
          <p className="mt-1 font-display text-lg font-bold">Write tests for a payments module</p>
        </div>
        <p className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${released ? "bg-teal text-white" : "bg-white/10"}`} aria-live="polite">
          <Icon size={16} aria-hidden /> $260 {steps[current].funds}
        </p>
      </div>
      <ol className="mt-3">
        {steps.map((step, index) => (
          <li key={step.name}>
            <button type="button" onClick={() => setCurrent(index)} aria-current={index === current ? "step" : undefined} className={`flex w-full cursor-pointer gap-4 rounded-2xl p-3 text-left transition-colors ${index === current ? "bg-white/10" : "hover:bg-white/5"}`}>
              <span className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border text-xs font-bold ${index < current ? "border-teal bg-teal" : index === current ? "border-coral bg-coral" : "border-white/40"}`}>
                {index < current ? <Check size={14} aria-hidden /> : index + 1}
              </span>
              <span>
                <span className="font-semibold">{step.name}</span> <span className="text-sm text-slate-300">{step.who}</span>
                {index === current && <span className="mt-1 block text-sm leading-6 text-slate-200">{step.text}</span>}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <button type="button" onClick={() => setCurrent((current + 1) % steps.length)} className="btn mt-3 w-full bg-white text-ink hover:bg-slate-200">
        {released ? "Start again" : `Next: ${steps[current + 1].name.toLowerCase()}`}
      </button>
    </div>
  );
}
