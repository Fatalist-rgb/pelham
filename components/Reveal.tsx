import type { CSSProperties, ReactNode } from "react";

type Variant = "up" | "left" | "right" | "scale" | "fade";

// Server component: emits a marked-up wrapper. The single ScrollFx client
// engine adds `.is-in` when it scrolls into view (CSS handles the motion).
// Without JS, `html:not(.js)` rules reveal everything immediately.
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  as: Tag = "div",
  className = "",
  style,
}: {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  style?: CSSProperties;
}) {
  const Comp = Tag as React.ElementType;
  return (
    <Comp
      data-reveal
      className={`reveal reveal--${variant} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Comp>
  );
}
