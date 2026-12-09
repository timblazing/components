"use client";

import { ChevronRight } from "lucide-react";
import { type KeyboardEvent, type MouseEvent, type ReactNode, useId } from "react";
import { cn } from "cn";
import "./workspace.css";

type BlockIcon = (props: { className?: string }) => ReactNode;

const focusRing = "outline-none focus-visible:outline-2 focus-visible:outline-(--ui-ring)";
const inlineLink = "flex shrink-0 items-center gap-1 rounded-md";
const labelText = "truncate text-[13px]/5 tracking-[-0.005em]";
const detailText = "truncate text-xs/4 tracking-[-0.005em]";
const rowHighlight = "transition-colors duration-100 hover:bg-(--workspace-bg-hover)";

export function Page({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="@container min-h-svh bg-(--workspace-bg-main) text-(--workspace-fg-primary)" data-proj-workspace>
      <div className={cn("w-full px-4 pb-12 pt-8 @3xl:px-8", className)}>{children}</div>
    </div>
  );
}

export function PageHeader({
  title,
  description,
  actions,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4", className)} data-slot="page-header">
      <div className="min-w-0 grow basis-80">
        <h1 className="text-[21px]/7 font-semibold tracking-[-0.01em] text-(--workspace-fg-primary)">{title}</h1>
        {description && <p className="mt-1 text-sm/5 text-(--workspace-fg-muted)">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2 max-sm:w-full">{actions}</div>}
    </header>
  );
}

export function Tile({
  icon: Icon,
  title,
  meta,
  href,
  linkLabel = "View all",
  actions,
  children,
  className,
  bodyClassName,
}: {
  icon?: BlockIcon;
  title?: ReactNode;
  meta?: ReactNode;
  href?: string;
  linkLabel?: string;
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  const titleId = useId();
  const hasHeading = Boolean(title || Icon || meta || href || actions);

  return (
    <section
      aria-labelledby={title ? titleId : undefined}
      className={cn(
        "flex min-w-0 flex-col rounded-[14px] border-[0.5px] border-(--workspace-edge-tray) bg-(--workspace-bg-tray) p-[5px] shadow-(--workspace-shadow-card)",
        hasHeading && "pt-0",
        className,
      )}
      data-slot="tile"
    >
      {hasHeading && (
        <header className="flex min-h-[43px] min-w-0 items-center gap-[9px] pb-[11px] pl-[13px] pr-[11px] pt-3">
          {Icon && <Icon className="size-[15px] shrink-0 text-(--workspace-fg-muted)" />}
          {title && <h2 className={cn("min-w-0 font-medium text-(--workspace-fg-primary)", labelText)} id={titleId}>{title}</h2>}
          {meta != null && meta !== false && <span className={cn("min-w-0 text-(--workspace-fg-muted)", labelText)}>{meta}</span>}
          <span className="grow" />
          {actions}
          {href && (
            <a
              className={cn(inlineLink, labelText, "text-(--workspace-fg-secondary) transition-colors hover:text-(--workspace-fg-primary)", focusRing)}
              href={href}
            >
              {linkLabel}
              <ChevronRight aria-hidden className="size-3.5 text-(--workspace-fg-muted)" />
            </a>
          )}
        </header>
      )}
      <div
        className={cn(
          "flex min-h-0 grow flex-col overflow-hidden rounded-[10px] border-[0.5px] border-(--workspace-edge-tray-body) bg-(--workspace-bg-tray-body)",
          "shadow-[0_-0.5px_0_var(--workspace-tray-lip)]",
          bodyClassName,
        )}
        data-slot="tile-body"
      >
        {children}
      </div>
    </section>
  );
}

export function TileRow({
  href,
  onClick,
  selected = false,
  children,
  className,
}: {
  href?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  selected?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const row = {
    "data-slot": "tile-row",
    className: cn(
      "flex w-full min-w-0 items-center gap-3 border-b-[0.5px] border-(--workspace-edge-tabs) py-2.5 pl-4 pr-3 text-left",
      "text-[13px]/5 tracking-[-0.005em] text-(--workspace-fg-primary) last:border-b-0",
      (href || onClick) && [rowHighlight, focusRing, "cursor-pointer focus-visible:-outline-offset-2"],
      selected && "bg-(--workspace-bg-hover)",
      className,
    ),
    children,
  };

  if (href) return <a {...row} href={href} onClick={onClick} aria-current={selected || undefined} />;
  if (onClick) return <button {...row} type="button" onClick={onClick} aria-pressed={selected || undefined} />;
  return <div {...row} data-selected={selected || undefined} />;
}

export function RowText({ title, detail }: { title: ReactNode; detail?: ReactNode }) {
  return (
    <span className="flex min-w-0 grow flex-col">
      <span className={cn(labelText, "text-(--workspace-fg-primary)")}>{title}</span>
      {detail && <span className={cn(detailText, "text-(--workspace-fg-tertiary)")}>{detail}</span>}
    </span>
  );
}

export type StatDot = "green" | "blue" | "amber" | "red";

export interface Stat {
  label: string;
  icon?: BlockIcon;
  value: ReactNode;
  suffix?: ReactNode;
  foot?: ReactNode;
  dot?: StatDot;
  href?: string;
}

const statDotClasses: Record<StatDot, string> = {
  green: "bg-(--workspace-live)",
  blue: "bg-(--workspace-deploying)",
  amber: "bg-(--workspace-pending)",
  red: "bg-(--workspace-down)",
};

function StatCell({ stat }: { stat: Stat }) {
  const { label, icon: Icon, value, suffix, foot, dot, href } = stat;
  return (
    <div
      className={cn(
        "relative min-w-0 border-(--workspace-edge-card) px-4 py-3.5",
        "@max-3xl:odd:border-r-[0.5px] @max-3xl:[&:nth-child(-n+2)]:border-b-[0.5px] @3xl:not-last:border-r-[0.5px]",
        href && "transition-colors hover:bg-(--workspace-bg-hover)",
      )}
      data-slot="stat"
    >
      <dt className="flex items-center gap-[7px] text-[13px]/5 tracking-[-0.005em] text-(--workspace-fg-secondary)">
        {Icon && <Icon className="size-3.5 shrink-0 text-(--workspace-fg-muted)" />}
        {href ? (
          <a href={href} className="truncate outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-(--ui-ring)">
            {label}
          </a>
        ) : <span className="truncate">{label}</span>}
      </dt>
      <dd className="mt-2 flex items-baseline gap-[5px]">
        <span className="text-2xl/8 tracking-[-0.02em] text-(--workspace-fg-primary) tabular-nums">{value}</span>
        {suffix && <span className={cn(labelText, "text-(--workspace-fg-muted)")}>{suffix}</span>}
      </dd>
      {foot && (
        <dd className={cn("mt-[22px] flex items-center gap-[7px] text-(--workspace-fg-muted)", detailText)}>
          {dot && <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", statDotClasses[dot])} data-dot={dot} />}
          <span className="truncate">{foot}</span>
        </dd>
      )}
    </div>
  );
}

export function StatStrip({ stats, className }: { stats: Stat[]; className?: string }) {
  return (
    <div className={cn("@container", className)}>
      <dl className="grid grid-cols-2 @3xl:grid-cols-4">
        {stats.map((stat) => <StatCell key={stat.label} stat={stat} />)}
      </dl>
    </div>
  );
}

export function Notice({
  title,
  detail,
  action,
  href,
  onClick,
  tone = "blue",
  className,
}: {
  title: ReactNode;
  detail?: ReactNode;
  action: ReactNode;
  tone?: "blue" | "amber";
  className?: string;
} & ({ href: string; onClick?: never } | { href?: never; onClick: () => void })) {
  const notice = {
    "data-slot": "notice",
    className: cn(
      "flex w-full items-center gap-3 overflow-clip rounded-[10px] border-[0.5px] border-(--workspace-edge-card) bg-(--workspace-bg-card) px-[18px] py-3 text-left shadow-(--workspace-shadow-card) transition-colors hover:bg-(--workspace-bg-hover)",
      focusRing,
      className,
    ),
    children: (
      <>
        <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center">
          <span className={cn("size-3.5 rounded-full border-2", tone === "amber" ? "border-(--workspace-pending)" : "border-(--workspace-blue)")} data-tone={tone} />
        </span>
        <span className="min-w-0 grow truncate text-[13px]/5">
          <strong className="font-medium text-(--workspace-fg-primary)">{title}</strong>
          {detail && <span className="text-(--workspace-fg-tertiary)"> · {detail}</span>}
        </span>
        <span className={cn(inlineLink, "text-xs/4 font-medium text-(--workspace-fg-tertiary)")}>
          {action}
          <ChevronRight aria-hidden="true" className="size-3.5" />
        </span>
      </>
    ),
  };

  return href ? <a {...notice} href={href} /> : <button {...notice} onClick={onClick} type="button" />;
}

export function DataTable({
  head,
  children,
  className,
  label,
}: {
  head?: ReactNode;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <div className={cn("min-w-0 overflow-x-auto", className)} data-slot="data-table">
      <table className="w-full min-w-max border-separate border-spacing-0 text-left" aria-label={label}>
        {head && <thead><tr>{head}</tr></thead>}
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

const tableCell = "border-b-[0.5px] border-r-[0.5px] border-b-(--workspace-edge) border-r-(--workspace-edge-cell) p-0 align-middle last:border-r-0";
const columnInner = "flex items-center pr-3 text-[13px]/5 text-(--workspace-fg-secondary)";
const columnSpacing = (first: boolean) => first ? "gap-3 pl-5" : "gap-2 pl-3.5";

export function Th({
  children,
  first = false,
  width,
  icon: Icon,
  trail,
  sort,
}: {
  children?: ReactNode;
  first?: boolean;
  width?: number;
  icon?: BlockIcon;
  trail?: ReactNode;
  sort?: "ascending" | "descending" | "none";
}) {
  return (
    <th scope="col" aria-sort={sort} className={cn(tableCell, "h-10 font-normal")} style={width ? { width, minWidth: width } : undefined}>
      <div className={cn(columnInner, columnSpacing(first), "h-10")}>
        {Icon && <Icon className="size-4 shrink-0 text-(--workspace-fg-muted)" />}
        <span className="truncate whitespace-nowrap font-medium tracking-[-0.01em]">{children}</span>
        {trail && <span className="ms-auto flex items-center">{trail}</span>}
      </div>
    </th>
  );
}

const nestedControl = "a, button, input, select, textarea, [role=button], [role=menuitem]";

export function Tr({
  children,
  selected = false,
  onClick,
  className,
}: {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  function click(event: MouseEvent<HTMLTableRowElement>) {
    if (event.target !== event.currentTarget && (event.target as Element).closest(nestedControl)) return;
    onClick?.();
  }

  function keyDown(event: KeyboardEvent<HTMLTableRowElement>) {
    if (event.target !== event.currentTarget || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    onClick?.();
  }

  return (
    <tr
      aria-selected={selected || undefined}
      className={cn(
        "group/row",
        rowHighlight,
        selected && "bg-(--workspace-bg-hover)",
        onClick && [focusRing, "cursor-pointer focus-visible:-outline-offset-2"],
        className,
      )}
      onClick={onClick && click}
      onKeyDown={onClick && keyDown}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </tr>
  );
}

export function Td({
  children,
  first = false,
  height = 44,
  className,
}: {
  children?: ReactNode;
  first?: boolean;
  height?: number;
  className?: string;
}) {
  return (
    <td className={tableCell}>
      <div className={cn(columnInner, columnSpacing(first), "min-w-0 whitespace-nowrap", className)} style={{ height }}>
        {children}
      </div>
    </td>
  );
}

export function SectionLabel({ children, aside, className }: { children: ReactNode; aside?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex h-7 shrink-0 items-end justify-between gap-2 px-2.5 pb-1.5 text-(--workspace-fg-muted)", className)}>
      <span className="whitespace-nowrap text-[11px]/3.5 font-medium uppercase tracking-[0.08em]">{children}</span>
      {aside && <span className="text-xs/4">{aside}</span>}
    </div>
  );
}

export function EmptyState({ children, action, className }: { children: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex grow flex-col items-center justify-center gap-3 px-4 py-10 text-center text-[13px]/5 text-(--workspace-fg-muted)", className)} data-slot="empty-state">
      <p>{children}</p>
      {action}
    </div>
  );
}

export interface Bar {
  key: string;
  label: string;
  value: number;
  href?: string;
}

export function barTone(value: number, warn: number, hot: number) {
  if (value >= hot) return "hot";
  return value >= warn ? "warn" : "idle";
}

const barColors = { hot: "bg-(--ui-chart-hot)", warn: "bg-(--ui-chart-warn)", idle: "bg-(--ui-chart-idle) group-hover:bg-(--ui-chart-idle-hover)" };
const plotHeight = 213;
const axisTicks = [100, 75, 50, 25, 0];

function BarColumn({
  bar,
  tone,
  height,
  label,
}: {
  bar: Bar;
  tone: keyof typeof barColors;
  height: number;
  label: string;
}) {
  const column = {
    "aria-label": label,
    title: label,
    className: cn("group flex h-full min-w-0 grow flex-col items-center justify-end gap-2 rounded-md", focusRing),
    children: (
      <>
        <span className={cn("w-7 shrink-0 rounded-t-[5px] transition-colors", barColors[tone])} data-tone={tone} style={{ height }} />
        <span className="max-w-full truncate text-[11px]/[14px] text-(--workspace-fg-muted) transition-colors group-hover:text-(--workspace-fg-secondary)">{bar.label}</span>
      </>
    ),
  };

  return (
    <li className="flex h-full min-w-0 flex-1">
      {bar.href ? <a href={bar.href} {...column} /> : <div role="img" {...column} />}
    </li>
  );
}

export function BarChart({
  bars,
  warn = 60,
  hot = 85,
  format = (value) => "" + value + "%",
  empty = "No readings yet.",
}: {
  bars: Bar[];
  warn?: number;
  hot?: number;
  format?: (v: number) => string;
  empty?: ReactNode;
}) {
  if (!bars.length) return <EmptyState>{empty}</EmptyState>;

  return (
    <div className="flex grow gap-2.5 pb-3 pl-3.5 pr-4 pt-4" data-slot="bar-chart">
      <div aria-hidden="true" className="relative h-[235px] w-7 shrink-0 text-[11px]/[14px] text-(--ui-text-muted)">
        {axisTicks.map((tick) => (
          <span className="absolute left-0" key={tick} style={{ top: (1 - tick / 100) * plotHeight - 7 }}>
            {format(tick)}
          </span>
        ))}
      </div>
      <ol className="flex h-[235px] min-w-0 grow items-end gap-3">
        {bars.map((bar) => {
          const value = Number.isFinite(bar.value) ? bar.value : 0;
          const height = Math.min(plotHeight, Math.max(2, Math.round(value * plotHeight / 100)));
          return <BarColumn bar={bar} key={bar.key} tone={barTone(value, warn, hot)} height={height} label={bar.label + ", " + format(value)} />;
        })}
      </ol>
    </div>
  );
}
