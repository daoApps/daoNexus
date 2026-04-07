import { Link } from 'react-router-dom'
import type { AppConfig } from '@/types/app'

interface AppCardProps {
  app: AppConfig
  index: number
}

export function AppCard({ app, index }: AppCardProps) {
  const Icon = app.icon
  
  return (
    <Link
      to={app.path}
      className="group relative overflow-hidden rounded-xl bg-card border border-border p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-glow-sm animate-fade-in"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Gradient background on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${app.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
      
      {/* Icon */}
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${app.color} mb-4`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      
      {/* Content */}
      <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
        {app.nameZh}
      </h3>
      <p className="text-sm text-muted-foreground line-clamp-2">
        {app.description}
      </p>
      
      {/* Arrow indicator */}
      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
        <svg 
          className="w-5 h-5 text-primary transform group-hover:translate-x-1 transition-transform" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  )
}
