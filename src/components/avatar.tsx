"use client";

import { useState } from "react";
import Image from "next/image";
import { profile } from "@/lib/data";

const initials = profile.name
  .split(" ")
  .map((part) => part[0])
  .slice(0, 2)
  .join("")
  .toUpperCase();

export function Avatar({ size = 224 }: { size?: number }) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        style={{ width: size, height: size }}
        className="flex items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-4xl font-semibold text-white"
      >
        {initials}
      </div>
    );
  }

  return (
    <Image
      src={profile.avatar}
      alt={profile.name}
      width={size}
      height={size}
      priority
      onError={() => setErrored(true)}
      className="size-full rounded-full object-cover"
      style={{ width: size, height: size }}
    />
  );
}
