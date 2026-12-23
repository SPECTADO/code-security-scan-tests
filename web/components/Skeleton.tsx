"use client";

import { useMemo } from "react";

export function Skeleton({ rows }: { rows: number }) {
  const widths = useMemo(
    () => Array.from({ length: rows }, () => 40 + Math.floor(Math.random() * 50)),
    [rows],
  );
  return (
    <div aria-hidden>
      {widths.map((w, i) => (
        <div key={i} style={{ width: `${w}%`, height: 12, background: "#eee", margin: "6px 0" }} />
      ))}
    </div>
  );
}
