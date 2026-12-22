import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'secondary' | 'glass' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-brand-primary)] text-white shadow-[var(--shadow-xs)] hover:bg-[var(--color-brand-hover)] active:bg-[var(--color-brand-active)] border border-transparent',
  secondary:
    'bg-[var(--color-brand-soft)] text-[var(--color-brand-primary)] hover:bg-[var(--color-brand-soft-strong)] border border-transparent',
  glass:
    'glass-surface text-[var(--color-navy-900)] hover:border-[rgba(0,50,160,0.28)] hover:bg-white/85',
  ghost:
    'bg-transparent text-[var(--color-slate-700)] hover:bg-black/5 hover:text-[var(--color-navy-900)] border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-4 text-sm',
  md: 'min-h-[44px] px-5 text-sm',
  lg: 'min-h-[50px] px-7 text-base',
};

function getButtonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
  className: string,
): string {
  return [
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold no-underline transition duration-[var(--duration-fast)] ease-[var(--ease-standard)] select-none disabled:cursor-not-allowed disabled:opacity-55',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

export type ButtonAsButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    to?: undefined;
    href?: undefined;
  };

export type ButtonAsLinkProps = ButtonBaseProps &
  Omit<LinkProps, keyof ButtonBaseProps> & {
    to: LinkProps['to'];
    href?: undefined;
  };

export type ButtonAsAnchorProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
    to?: undefined;
  };

export type ButtonProps =
  | ButtonAsButtonProps
  | ButtonAsLinkProps
  | ButtonAsAnchorProps;

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className = '',
    children,
  } = props;

  const classes = getButtonClasses(variant, size, fullWidth, className);

  if (props.to !== undefined) {
    const {
      variant: _v,
      size: _s,
      fullWidth: _fw,
      className: _c,
      children: _ch,
      href: _h,
      ...linkRest
    } = props;
    void _v;
    void _s;
    void _fw;
    void _c;
    void _ch;
    void _h;
    return (
      <Link className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  if (props.href !== undefined) {
    const {
      variant: _v,
      size: _s,
      fullWidth: _fw,
      className: _c,
      children: _ch,
      to: _t,
      rel,
      target,
      ...anchorRest
    } = props;
    void _v;
    void _s;
    void _fw;
    void _c;
    void _ch;
    void _t;
    const safeRel =
      target === '_blank' ? (rel ?? 'noopener noreferrer') : rel;
    return (
      <a className={classes} target={target} rel={safeRel} {...anchorRest}>
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    fullWidth: _fw,
    className: _c,
    children: _ch,
    to: _t,
    href: _h,
    type = 'button',
    ...buttonRest
  } = props;
  void _v;
  void _s;
  void _fw;
  void _c;
  void _ch;
  void _t;
  void _h;

  return (
    <button type={type} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
