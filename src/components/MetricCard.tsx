import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  className?: string;
}

export function MetricCard({ title, value, change, changeType = "neutral", icon: Icon, className }: MetricCardProps) {
  return (
    <div className={cn("bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm", className)}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</span>
        <div className="p-2 bg-slate-800/50 rounded-lg">
          <Icon className="w-5 h-5 text-emerald-400" />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div className="text-3xl font-bold text-white">{value}</div>
        {change && (
          <div className={cn("text-sm font-medium px-2 py-1 rounded-md", {
            "text-emerald-400 bg-emerald-400/10": changeType === "positive",
            "text-rose-400 bg-rose-400/10": changeType === "negative",
            "text-slate-400 bg-slate-400/10": changeType === "neutral",
          })}>
            {change}
          </div>
        )}
      </div>
    </div>
  );
}
