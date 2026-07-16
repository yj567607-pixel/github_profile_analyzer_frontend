import React, { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '../../utils/cn';
import { LucideIcon } from 'lucide-react';
import gsap from 'gsap';

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  description?: string;
  trend?: { value: number; isPositive: boolean };
  className?: string;
  color?: string;
  gradient?: string;
  delay?: number;
  suffix?: string;
}

function StatsCard({ title, value, icon: Icon, description, trend, className, color = 'text-blue-500', gradient = 'from-blue-500/20 to-blue-600/5', delay = 0, suffix }: StatsCardProps) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(counterRef, { once: true });

  useEffect(() => {
    if (!isInView || !counterRef.current) return;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: value,
      duration: 2,
      delay: delay,
      ease: 'power2.out',
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = Math.floor(obj.val).toLocaleString();
        }
      },
    });
  }, [isInView, value, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6, scale: 1.02 }}
      className={cn(
        'relative overflow-hidden rounded-2xl border bg-card/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-xl transition-all duration-300 group',
        className
      )}
    >
      {/* Background gradient */}
      <div className={cn('absolute inset-0 bg-gradient-to-br opacity-50', gradient)} />

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className={cn('rounded-xl p-2.5 bg-gradient-to-br', gradient, 'shadow-lg', 'transition-transform duration-300 group-hover:scale-110')}>
            <Icon className={cn('h-5 w-5', color)} />
          </div>
        </div>

        <div className="space-y-1">
          <span ref={counterRef} className="text-3xl font-bold tracking-tight">
            0
          </span>
          {suffix && <span className="text-3xl font-bold tracking-tight">{suffix}</span>}
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
          {trend && (
            <div className={cn('text-xs font-semibold flex items-center gap-1', trend.isPositive ? 'text-emerald-500' : 'text-red-500')}>
              <span className={cn('inline-block w-0 h-0 border-l-4 border-r-4 border-b-0', trend.isPositive ? 'border-l-transparent border-r-transparent border-b-emerald-500' : 'border-l-transparent border-r-transparent border-b-red-500', trend.isPositive ? '' : 'rotate-180')} />
              {Math.abs(trend.value)}%
            </div>
          )}
        </div>
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
      </div>
    </motion.div>
  );
}

export { StatsCard };
