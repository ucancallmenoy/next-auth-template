import { ReactNode } from "react"

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export default function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div className={`
      bg-white rounded-xl border border-slate-200 shadow-sm
      ${hover ? "transition-all duration-200 hover:shadow-lg hover:-translate-y-1" : ""}
      ${className}
    `}>
      {children}
    </div>
  )
}

export function CardHeader({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`px-6 py-5 border-b border-slate-200 ${className}`}>
      {children}
    </div>
  )
}

export function CardContent({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`px-6 py-5 ${className}`}>
      {children}
    </div>
  )
}

export function CardFooter({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`px-6 py-4 border-t border-slate-200 bg-slate-50 rounded-b-xl ${className}`}>
      {children}
    </div>
  )
}