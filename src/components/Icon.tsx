import React from 'react';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

export type IconProps = {
  size?: number;
  stroke?: number;
  color?: string;
  fill?: string;
};

const wrap = (size: number, stroke: number, color: string, fill: string, children: React.ReactNode) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={fill}>
    <Path stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" d="" />
    {children}
  </Svg>
);

// Helper to render a stroke icon with a single path
const StrokePath = ({ d, stroke, color }: { d: string; stroke: number; color: string }) => (
  <Path d={d} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" fill="none" />
);

const ico =
  (children: (color: string, stroke: number) => React.ReactNode) =>
  ({ size = 18, stroke = 1.5, color = '#000', fill = 'none' }: IconProps) =>
    (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill={fill}>
        {children(color, stroke)}
      </Svg>
    );

export const Icon = {
  Home: ico((c, s) => <StrokePath color={c} stroke={s} d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2h-3v-7h-8v7H5a2 2 0 0 1-2-2z" />),
  Wallet: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v2" />
      <StrokePath color={c} stroke={s} d="M3 7v10a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-1z" />
      <Circle cx={17} cy={13} r={1.2} fill={c} />
    </>
  )),
  Plus: ico((c, s) => <StrokePath color={c} stroke={s} d="M12 5v14M5 12h14" />),
  Minus: ico((c, s) => <StrokePath color={c} stroke={s} d="M5 12h14" />),
  Chart: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M3 3v18h18" />
      <StrokePath color={c} stroke={s} d="M7 14l4-5 3 3 5-7" />
    </>
  )),
  Vault: ico((c, s) => (
    <>
      <Rect x={3} y={4} width={18} height={16} rx={2} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={13} cy={12} r={3.5} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
      <StrokePath color={c} stroke={s} d="M13 8.5v-1M13 16.5v-1M16.5 12h1M9.5 12h-1" />
    </>
  )),
  Coin: ico((c, s) => (
    <>
      <Circle cx={12} cy={12} r={9} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
      <StrokePath color={c} stroke={s} d="M9 12h6M12 9v6" />
    </>
  )),
  Gold: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M4 8l4-4h8l4 4-8 12z" />
      <StrokePath color={c} stroke={s} d="M4 8h16M10 4l-2 4 4 12 4-12-2-4" />
    </>
  )),
  Stocks: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M3 17l5-5 4 4 9-10" />
      <StrokePath color={c} stroke={s} d="M14 6h7v7" />
    </>
  )),
  Cash: ico((c, s) => (
    <>
      <Rect x={2} y={6} width={20} height={12} rx={1.5} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={12} cy={12} r={2.5} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
      <StrokePath color={c} stroke={s} d="M5 9v6M19 9v6" />
    </>
  )),
  Bank: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M3 10l9-6 9 6" />
      <StrokePath color={c} stroke={s} d="M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" />
    </>
  )),
  Filter: ico((c, s) => <StrokePath color={c} stroke={s} d="M3 5h18l-7 9v6l-4-2v-4z" />),
  Search: ico((c, s) => (
    <>
      <Circle cx={11} cy={11} r={7} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
      <StrokePath color={c} stroke={s} d="M21 21l-4.5-4.5" />
    </>
  )),
  Calendar: ico((c, s) => (
    <>
      <Rect x={3} y={5} width={18} height={16} rx={2} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
      <StrokePath color={c} stroke={s} d="M3 9h18M8 3v4M16 3v4" />
    </>
  )),
  Tag: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M20 12l-8 8-9-9V3h8z" />
      <Circle cx={7.5} cy={7.5} r={1.2} fill={c} />
    </>
  )),
  Arrow: ico((c, s) => <StrokePath color={c} stroke={s} d="M5 12h14M13 6l6 6-6 6" />),
  ArrowDown: ico((c, s) => <StrokePath color={c} stroke={s} d="M12 5v14M6 13l6 6 6-6" />),
  ArrowUp: ico((c, s) => <StrokePath color={c} stroke={s} d="M12 19V5M6 11l6-6 6 6" />),
  Check: ico((c, s) => <StrokePath color={c} stroke={s} d="M5 12l5 5L20 7" />),
  X: ico((c, s) => <StrokePath color={c} stroke={s} d="M6 6l12 12M18 6L6 18" />),
  Bell: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8z" />
      <StrokePath color={c} stroke={s} d="M10 21a2 2 0 0 0 4 0" />
    </>
  )),
  Bolt: ico((c, s) => <StrokePath color={c} stroke={s} d="M13 2L4 14h7l-1 8 9-12h-7z" />),
  Eye: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <Circle cx={12} cy={12} r={3} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
    </>
  )),
  Dot: ico((c) => <Circle cx={12} cy={12} r={3} fill={c} />),
  Menu: ico((c, s) => <StrokePath color={c} stroke={s} d="M4 7h16M4 12h16M4 17h16" />),
  Receipt: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z" />
      <StrokePath color={c} stroke={s} d="M8 8h8M8 12h8M8 16h5" />
    </>
  )),
  Clock: ico((c, s) => (
    <>
      <Circle cx={12} cy={12} r={9} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
      <StrokePath color={c} stroke={s} d="M12 7v5l3 2" />
    </>
  )),
  Sun: ico((c, s) => (
    <>
      <Circle cx={12} cy={12} r={4} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
      <StrokePath color={c} stroke={s} d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </>
  )),
  Moon: ico((c, s) => (
    <StrokePath color={c} stroke={s} d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  )),
  // Categories
  Food: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M4 3v8a4 4 0 0 0 4 4v6" />
      <StrokePath color={c} stroke={s} d="M8 3v8M4 7h4" />
      <StrokePath color={c} stroke={s} d="M16 3c-2 0-3 4-3 7s1 5 3 5v6" />
    </>
  )),
  Transport: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M5 17V8l2-4h10l2 4v9" />
      <Circle cx={8} cy={17} r={1.8} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={16} cy={17} r={1.8} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
      <StrokePath color={c} stroke={s} d="M5 11h14" />
    </>
  )),
  Home2: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <StrokePath color={c} stroke={s} d="M9 22v-7h6v7" />
    </>
  )),
  Shop: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M3 7h18l-1 13H4z" />
      <StrokePath color={c} stroke={s} d="M8 7V5a4 4 0 0 1 8 0v2" />
    </>
  )),
  Health: ico((c, s) => <StrokePath color={c} stroke={s} d="M12 4v16M4 12h16" />),
  Subs: ico((c, s) => (
    <>
      <StrokePath color={c} stroke={s} d="M3 12a9 9 0 0 1 15-6.7L21 8" />
      <StrokePath color={c} stroke={s} d="M21 3v5h-5" />
      <StrokePath color={c} stroke={s} d="M21 12a9 9 0 0 1-15 6.7L3 16" />
      <StrokePath color={c} stroke={s} d="M3 21v-5h5" />
    </>
  )),
};

export type IconName = keyof typeof Icon;
