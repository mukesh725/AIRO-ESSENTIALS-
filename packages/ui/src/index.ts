import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const motionPreset = {
  duration: 0.4,
  ease: [0.16, 1, 0.3, 1] as const
};

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const airoPalette = {
  alabaster: "#F9F8F4",
  charcoal: "#171717",
  bone: "#EFEADF",
  saffron: "#C99B4A",
  basil: "#566B48",
  rose: "#A6685D"
};
