import type { CSSProperties, HTMLAttributes } from 'react';

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  direction?: 'row' | 'column';
  gap?: number | string;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
}

export function Stack({
  direction = 'column',
  gap = 4,
  align,
  justify,
  wrap = false,
  style,
  children,
  ...props
}: StackProps) {
  const gapValue = typeof gap === 'number' ? `${gap * 0.25}rem` : gap;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: direction,
        gap: gapValue,
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap ? 'wrap' : 'nowrap',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
