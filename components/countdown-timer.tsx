"use client";

import { useEffect, useState } from "react";

interface CountdownTimerProps {
  targetISO: string;
  className?: string;
  dark?: boolean;
}

function getTimeLeft(target: number) {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

export function CountdownTimer({
  targetISO,
  className = "",
  dark = false,
}: CountdownTimerProps) {
  const target = new Date(targetISO).getTime();
  const [time, setTime] = useState(() => getTimeLeft(target));

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Mins", value: time.minutes },
    { label: "Secs", value: time.seconds },
  ];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {units.map((unit, i) => (
        <div key={unit.label} className="flex items-center gap-3">
          <div className="text-center">
            <div
              className={`min-w-[64px] rounded-xl px-3 py-2 font-black text-2xl tabular-nums ${
                dark
                  ? "bg-[#FF6542] text-white"
                  : "bg-black/50 border border-[#FF6542]/30 text-[#FF6542]"
              }`}
            >
              {String(unit.value).padStart(2, "0")}
            </div>
            <div
              className={`mt-1 text-[9px] font-bold uppercase tracking-[0.2em] ${
                dark ? "text-white/60" : "text-[#EFD6AC]/50"
              }`}
            >
              {unit.label}
            </div>
          </div>
          {i < units.length - 1 && (
            <span
              className={`text-2xl font-black ${dark ? "text-white/30" : "text-[#FF6542]/50"}`}
            >
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
