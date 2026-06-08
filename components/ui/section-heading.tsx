import { AnimatedHeading } from "@/components/ui/animated-heading";

/**
 * Shared section title (English only). Left offset clears the fixed monogram
 * when the title sits near the top.
 */
export function SectionHeading({ text }: { text: string }) {
  return (
    <AnimatedHeading
      as="h2"
      text={text}
      className="t-display ml-12 text-[clamp(2.25rem,7vw,7.5rem)] sm:ml-16 md:ml-24"
    />
  );
}
