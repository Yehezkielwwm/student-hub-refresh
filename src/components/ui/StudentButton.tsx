import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'soft' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-[var(--accent-ink)] hover:bg-accent-hover shadow-soft active:translate-y-px',
  secondary:
    'bg-surface text-ink border border-border hover:bg-surface-2 hover:border-border-strong active:translate-y-px',
  ghost: 'text-muted hover:bg-surface-2 hover:text-ink',
  soft: 'bg-accent-soft text-accent hover:bg-accent-soft/70',
  danger: 'bg-danger text-accent-ink hover:bg-danger/90 shadow-soft active:translate-y-px',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-sm',
  md: 'h-10 px-4 text-sm gap-2 rounded-sm',
  lg: 'h-11 px-5 text-sm gap-2 rounded-sm',
  icon: 'h-10 w-10 rounded-sm',
  'icon-sm': 'h-8 w-8 rounded-sm',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: (ButtonVariant) | undefined
  size?: (ButtonSize) | undefined
  loading?: (boolean) | undefined
  icon?: (ReactNode) | undefined
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={cn(
        'pixel-btn inline-flex shrink-0 items-center justify-center font-semibold transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-1 focus-visible:ring-offset-bg',
        'disabled:pointer-events-none disabled:opacity-50',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : icon}
      {children}
    </button>
  )
}
