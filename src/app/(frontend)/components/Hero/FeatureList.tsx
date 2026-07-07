import FeatureCard from './FeatureCard'
import { CalendarDays, Users, Sparkles } from 'lucide-react'

const features = [
  {
    icon: <CalendarDays className="h-4 w-4" />,
    title: 'Smart Scheduling',
    description: ' conflict resolution for complex course grids.',
  },
  {
    icon: <Users className="h-4 w-4" />,
    title: 'Instructor Management',
    description: 'Track availability and workload across all departments.',
  },
  {
    icon: <Sparkles className="h-4 w-4" />,
    title: 'Course Planning',
    description: 'Visual curriculum mapping and resource allocation.',
  },
]

export default function FeatureList() {
  return (
    <div className="flex flex-col gap-4">
      {features.map((feature) => (
        <FeatureCard key={feature.title} {...feature} />
      ))}
    </div>
  )
}
