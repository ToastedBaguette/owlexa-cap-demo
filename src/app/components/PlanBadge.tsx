import { Badge } from "@/components/ui/badge";
import React from "react";
import { Title } from "chart.js";
import { cn } from "@/lib/utils";

function PlanBadge({ plan }: { plan: string }) {
  return (
    <Badge
      className={cn(
        "uppercase",
        plan === "platinum"
          ? "bg-slate-600"
          : plan === "gold"
            ? "bg-yellow-600"
            : "bg-gray-400",
      )}
    >
      {plan}
    </Badge>
  );
}

export default PlanBadge;
