'use client'

import { cn } from '@/lib/utils'
import { forwardRef } from 'react'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'

interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'destructive' | 'info'
  title?: string
  description?: string
  onClose?: () => void
  children?: React.ReactNode
}

const Toast = forwardRef<HTMLDivElement, ToastProps>(
  ({ className, variant = 'default', title, description, onClose, children, ...props }, ref) => {
    const baseClasses = 'relative flex w-full items-start space-x-3 rounded-lg border p-4 shadow-lg transition-all duration-300 animate-fade-in'
    
    const variants = {
      default: 'bg-background border-border text-foreground',
      success: 'bg-green-500/10 border-green-500/20 text-green-500',
      warning: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500',
      destructive: 'bg-destructive/10 border-destructive/20 text-destructive',
      info: 'bg-blue-500/10 border-blue-500/20 text-blue-500',
    }

    const icons = {
      default: Info,
      success: CheckCircle,
      warning: AlertCircle,
      destructive: AlertCircle,
      info: Info,
    }

    const Icon = icons[variant]

    return (
      <div
        ref={ref}
        className={cn(baseClasses, variants[variant], className)}
        {...props}
      >
        <div className="flex-shrink-0">
          <Icon className="h-5 w-5" />
        </div>
        
        <div className="flex-1 space-y-1">
          {title && (
            <div className="font-semibold text-sm">{title}</div>
          )}
          {description && (
            <div className="text-sm opacity-90">{description}</div>
          )}
          {children}
        </div>
        
        {onClose && (
          <button
            onClick={onClose}
            className="flex-shrink-0 p-1 rounded-md hover:bg-muted/50 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    )
  }
)

Toast.displayName = 'Toast'

export { Toast }
