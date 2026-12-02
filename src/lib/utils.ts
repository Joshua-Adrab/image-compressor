import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const BYTE_UNITS = ["B", "KB", "MB", "GB", "TB"] as const;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatBytes = (bytes: number): string => {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "0 B";
  }

  let value = bytes;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < BYTE_UNITS.length - 1) {
    value /= 1024;
    unitIndex++;
  }

  return unitIndex === 0
    ? `${value} B`
    : `${value.toFixed(2)} ${BYTE_UNITS[unitIndex]}`;
};
