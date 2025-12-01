"use client";

import { Loader2Icon } from "lucide-react";

type LoadingScreenProps = {
  title?: string;
  description?: string;
  className?: string;
};

export default function LoadingScreen({
  title = "Loading",
  description = "Preparing your form...",
  className,
}: LoadingScreenProps) {
  return (
    <div
      className={`flex min-h-[50dvh] sm:min-h-[60dvh] items-center justify-center p-6 ${
        className || ""
      }`}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="flex flex-col items-center gap-4">
        <Loader2Icon size={40} className="animate-spin text-slate-500" />
        <div className="text-center">
          <p className="text-slate-900 text-sm font-medium">{title}</p>
          <p className="text-slate-500 text-xs mt-1">{description}</p>
        </div>
      </div>
    </div>
  );
}
