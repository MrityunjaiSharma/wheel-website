export interface DeviceCapability {
  supportsWebGL: boolean;
  isLowPower: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  maxDpr: number;
}

export function detectDeviceCapability(): DeviceCapability {
  if (typeof window === "undefined") {
    return {
      supportsWebGL: false,
      isLowPower: false,
      prefersReducedMotion: false,
      isMobile: false,
      maxDpr: 1,
    };
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const isMobile = window.matchMedia("(max-width: 767px)").matches;

  let supportsWebGL = false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    supportsWebGL = Boolean(gl);
  } catch {
    supportsWebGL = false;
  }

  const nav = navigator as Navigator & { deviceMemory?: number };
  const memory = nav.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  const isLowPower = memory <= 4 || cores <= 4 || isMobile;

  return {
    supportsWebGL,
    isLowPower,
    prefersReducedMotion,
    isMobile,
    maxDpr: isLowPower ? 1.25 : 2,
  };
}
