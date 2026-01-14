import { useMemo } from "react";

const colors = ["#f97373", "#fb923c", "#facc15", "#4ade80", "#60a5fa", "#a855f7"];

export default function Avatar({ initials }) {
  const index = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < initials.length; i += 1) {
      sum += initials.charCodeAt(i);
    }
    return sum % colors.length;
  }, [initials]);

  return (
    <div 
      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm border-2 border-white" 
      style={{ backgroundColor: colors[index] }}
    >
      {initials}
    </div>
  );
}

