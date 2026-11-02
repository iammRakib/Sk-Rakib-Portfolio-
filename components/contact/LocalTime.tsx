"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

export function LocalTime() {
  const [timeString, setTimeString] = useState<string | null>(null);
  const [isWorkingHours, setIsWorkingHours] = useState<boolean>(true);

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      // Format time in Asia/Kolkata (IST: UTC+5:30)
      const istTime = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now);

      const istHours24 = parseInt(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          hour12: false,
        }).format(now),
        10
      );

      setTimeString(istTime);
      setIsWorkingHours(istHours24 >= 9 && istHours24 < 22);
    }

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2">
      <Clock className="w-4 h-4 text-ink shrink-0" />
      <div>
        <span className="text-ink font-medium">
          {timeString ? `${timeString} IST` : "India Standard Time (UTC+5:30)"}
        </span>
        {timeString && (
          <span className="text-ink-faint ml-1.5 hidden sm:inline">
            · {isWorkingHours ? "Active hours" : "Offline / asynchronous"}
          </span>
        )}
      </div>
    </div>
  );
}

