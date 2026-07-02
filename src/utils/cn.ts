/**
 * Utility function to combine Tailwind CSS class names
 * Useful for conditional styling and merging class names
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes
    .filter((cls) => typeof cls === 'string' && cls.length > 0)
    .join(' ')
    .trim();
}
