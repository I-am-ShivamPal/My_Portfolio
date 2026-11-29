"use client";

import { useId } from "react";

export function ConnectionNetworkVisual({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const uid = useId();
  const gradId = `contact-net-${uid}`;

  return (
    <div className="contact-network-box" aria-hidden="true">
      <div className="contact-network-head">
        <span className="contact-network-label">NEURAL RELAY</span>
        <span className="contact-network-meta">Mailto · Social Endpoints</span>
      </div>

      <svg
        viewBox="0 0 320 82"
        className="contact-network-svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        <path
          d="M 28 42 C 74 14, 108 14, 156 42 C 204 70, 240 70, 292 42"
          fill="none"
          stroke="rgba(148, 163, 184, 0.16)"
          strokeWidth="1.5"
        />
        <path
          d="M 28 42 C 74 70, 108 70, 156 42 C 204 14, 240 14, 292 42"
          fill="none"
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth="1.5"
        />

        <path
          d="M 28 42 C 74 14, 108 14, 156 42 C 204 70, 240 70, 292 42"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.6"
          strokeDasharray="6 8"
          className={reducedMotion ? "" : "contact-signal-line"}
        />
        <path
          d="M 28 42 C 74 70, 108 70, 156 42 C 204 14, 240 14, 292 42"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.4"
          strokeDasharray="5 9"
          opacity="0.7"
          className={reducedMotion ? "" : "contact-signal-line-reverse"}
        />

        <line
          x1="28"
          y1="42"
          x2="292"
          y2="42"
          stroke="rgba(96, 165, 250, 0.2)"
          strokeWidth="1"
        />

        <circle cx="28" cy="42" r="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
        <circle cx="92" cy="24" r="3.5" fill="#60a5fa" />
        <circle cx="92" cy="60" r="3.5" fill="#818cf8" />
        <circle cx="156" cy="42" r="7" fill="rgba(37, 99, 255, 0.26)" stroke="#60a5fa" strokeWidth="1.8" />
        <circle cx="156" cy="42" r="2.6" fill="#dbeafe" />
        <circle cx="222" cy="24" r="3.5" fill="#a78bfa" />
        <circle cx="222" cy="60" r="3.5" fill="#38bdf8" />
        <circle cx="292" cy="42" r="5" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.8" />
      </svg>
    </div>
  );
}
