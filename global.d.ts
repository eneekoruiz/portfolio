declare module "*.css";

interface Window {
  /** Set before anything paints on devices with very little memory. */
  __LITE?: boolean;
}
