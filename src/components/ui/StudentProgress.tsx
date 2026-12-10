import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { clamp } from '@/lib/utils'

export function Progress({
  value,
  className,
  barClassName,
  color,
}: {
  value: number
  className?: (string) | undefined
  barClassName?: (string) | undefined
  color?: (string) | undefined
}) {
  const safe = clamp(Math.round(value), 0, 100)
  return (
    <div
      className={cn('pixel-progress h-3 w-full overflow-hidden bg-surface-3', className)}
      role="progressbar"
      aria-valuenow={safe}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className={cn('h-full rounded-full bg-accent', barClassName)}
        {...(color ? { style: { backgroundColor: color } } : {})}
        initial={false}
        animate={{ width: `${safe}%` }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
    </div>
  )
}
