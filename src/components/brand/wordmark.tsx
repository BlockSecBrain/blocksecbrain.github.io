import { LogoMark } from "./logo-mark";

type WordmarkProps = {
  /** Also render the logo mark to the left of the name. */
  withMark?: boolean;
  markSize?: number;
  className?: string;
};

/** "Block<Sec>Brain" with "Sec" in the brand colour. */
export function Wordmark({ withMark = true, markSize = 32, className }: WordmarkProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      {withMark ? <LogoMark size={markSize} className="shrink-0 text-fg-0" /> : null}
      <span className="text-lg font-semibold tracking-tight text-fg-0">
        Block<span className="text-brand">Sec</span>Brain
      </span>
    </span>
  );
}
