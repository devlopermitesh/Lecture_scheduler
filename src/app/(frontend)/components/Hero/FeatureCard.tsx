import type { ReactNode } from 'react'

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex items-start gap-3 ">
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white                 backdrop-blur-md
                border border-white/20
                shadow-lg"
      >
        {icon}
      </div>
      <div>
        <p className="text-md font-bold text-white">{title}</p>
        <p className="text-xs text-white/70">{description}</p>
      </div>
    </div>
  )
}
