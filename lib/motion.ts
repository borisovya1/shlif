import type { FeatureBundle } from "framer-motion";

/** Ленивая загрузка функций framer-motion для <LazyMotion features={loadMotionFeatures}>. */
export const loadMotionFeatures = (): Promise<FeatureBundle> =>
  import("@/lib/motion-features").then((mod) => mod.default);
