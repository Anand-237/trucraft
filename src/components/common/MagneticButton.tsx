import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

interface BaseProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  strength?: number;
  ariaLabel?: string;
}

type ButtonProps = BaseProps & {
  to?: undefined;
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

type RouterLinkProps = BaseProps & {
  to: string;
  href?: undefined;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

type AnchorProps = BaseProps & {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export type MagneticButtonProps = ButtonProps | RouterLinkProps | AnchorProps;

const VARIANT_CLASSES: Record<NonNullable<BaseProps['variant']>, string> = {
  primary:
    'bg-[#BFE5FA] text-[#171717] border border-[#8CCCEB] hover:bg-[#8CCCEB] hover:-translate-y-0.5 shadow-xs',
  secondary:
    'bg-[#DFF2FC] text-[#171717] border border-[#8CCCEB]/75 hover:bg-[#BFE5FA] hover:-translate-y-0.5',
  outline:
    'bg-white text-[#171717] border border-[#8CCCEB] hover:bg-[#EFF8FD] hover:border-[#8CCCEB] hover:-translate-y-0.5',
  ghost:
    'bg-transparent text-[#171717] border border-transparent hover:bg-[#EFF8FD]',
};

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    className = '',
    variant = 'primary',
    strength = 0.2,
    ariaLabel,
  } = props;

  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseClasses = `tc-magnetic-btn relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-[background-color,border-color,color,transform] duration-300 ease-out min-h-[48px] select-none ${VARIANT_CLASSES[variant]} ${className}`;

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.28s ease, border-color 0.28s ease'
        : 'transform 0.12s linear, background-color 0.28s ease, border-color 0.28s ease',
  };

  const innerContent = (
    <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
  );

  if (props.to !== undefined) {
    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        to={props.to}
        onClick={props.onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={baseClasses}
        aria-label={ariaLabel}
      >
        {innerContent}
      </Link>
    );
  }

  if (props.href !== undefined) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={baseClasses}
        aria-label={ariaLabel}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`${baseClasses} disabled:opacity-60`}
      aria-label={ariaLabel}
    >
      {innerContent}
    </button>
  );
}
