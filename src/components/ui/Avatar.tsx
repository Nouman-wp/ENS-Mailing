'use client'

import { cn } from '@/lib/utils'
import { forwardRef } from 'react'
import { User } from 'lucide-react'

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string
  alt?: string
  fallback?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  status?: 'online' | 'away' | 'busy' | 'offline'
  children?: React.ReactNode
}

const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt, fallback, size = 'md', status, children, ...props }, ref) => {
    const baseClasses = 'relative inline-flex items-center justify-center rounded-full bg-muted overflow-hidden'
    
    const sizes = {
      sm: 'h-8 w-8 text-xs',
      md: 'h-10 w-10 text-sm',
      lg: 'h-12 w-12 text-base',
      xl: 'h-16 w-16 text-lg',
    }

    const statusClasses = {
      online: 'status-online',
      away: 'status-away',
      busy: 'status-busy',
      offline: 'bg-muted-foreground',
    }

    return (
      <div
        ref={ref}
        className={cn(baseClasses, sizes[size], className)}
        {...props}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            {fallback ? (
              <span className="font-semibold text-muted-foreground">
                {fallback}
              </span>
            ) : (
              <User className="h-1/2 w-1/2 text-muted-foreground" />
            )}
          </div>
        )}
        
        {status && status !== 'offline' && (
          <div className={cn(
            'absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background',
            statusClasses[status]
          )} />
        )}
        
        {children}
      </div>
    )
  }
)

Avatar.displayName = 'Avatar'

export { Avatar }
