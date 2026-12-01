import React from "react";
import { Loader2 } from "lucide-react";

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = "Lezzetler yükleniyor..." }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] p-8 text-center">
      <div className="relative flex items-center justify-center mb-4">
        <div className="w-12 h-12 rounded-full border-4 border-orange-200 border-t-primary animate-spin" />
        <Loader2 className="w-6 h-6 text-primary absolute animate-pulse" />
      </div>
      <p className="text-sm font-medium text-neutral-600">{message}</p>
    </div>
  );
}
