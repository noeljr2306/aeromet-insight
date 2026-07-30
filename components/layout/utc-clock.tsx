"use client";

import { useEffect, useState } from "react";

export function UTCClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const utc = new Date().toLocaleTimeString("en-GB", {
        timeZone: "UTC",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      setTime(utc);
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden text-sm font-medium text-slate-600 md:block">
      {time} UTC
    </div>
  );
}
