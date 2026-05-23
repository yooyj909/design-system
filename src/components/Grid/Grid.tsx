import type { CSSProperties, HTMLAttributes } from 'react';

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  columns?: number | string;
  gap?: number | string;
  rowGap?: number | string;
  columnGap?: number | string;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyItems'];
}

export interface GridItemProps extends HTMLAttributes<HTMLDivElement> {
  colSpan?: number;
  rowSpan?: number;
}

function Grid({ columns = 12, gap, rowGap, columnGap, align, justify, style, children, ...props }: GridProps) {
  const toRem = (v: number | string) => typeof v === 'number' ? `${v * 0.25}rem` : v;
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: typeof columns === 'number' ? `repeat(${columns}, 1fr)` : columns,
        gap: gap !== undefined ? toRem(gap) : undefined,
        rowGap: rowGap !== undefined ? toRem(rowGap) : undefined,
        columnGap: columnGap !== undefined ? toRem(columnGap) : undefined,
        alignItems: align,
        justifyItems: justify,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

function GridItem({ colSpan, rowSpan, style, children, ...props }: GridItemProps) {
  return (
    <div
      style={{
        gridColumn: colSpan ? `span ${colSpan}` : undefined,
        gridRow: rowSpan ? `span ${rowSpan}` : undefined,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

Grid.Item = GridItem;
export { Grid };
