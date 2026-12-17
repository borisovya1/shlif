// Набор возможностей framer-motion для LazyMotion: подгружается отдельным чанком после гидрации,
// поэтому не попадает в основной JS страницы. См. loadMotionFeatures в lib/motion.ts.
export { domAnimation as default } from "framer-motion";
