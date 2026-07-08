import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'
interface OverViewProps {
  title: string
  value: string | number
  icon: LucideIcon
  description?: string
  loading?: boolean
  className?: string
}
const OverViewCard = ({
  title,
  value,
  icon: Icon,
  description,
  loading,
  className,
}: OverViewProps) => {
  return (
    <Card className={cn('gap-2', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="h-7 w-16 animate-pulse rounded bg-muted" />
        ) : (
          <div className="text-2xl font-bold">{value}</div>
        )}

        {description && !loading && (
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        )}
      </CardContent>
    </Card>
  )
}
export default OverViewCard
