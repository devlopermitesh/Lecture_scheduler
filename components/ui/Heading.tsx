import { twMerge } from 'tailwind-merge'

interface Props {
  title: string
  description: string
  children: React.ReactNode
  className?: string
}
const Heading = ({ children, title, description, className }: Props) => {
  return (
    <div
      className={twMerge(
        'flex flex-row gap-4  sm:items-center justify-between max-w-7xl',
        className
      )}
    >
      <div className="">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        <p className="text-sm text-muted-foreground sm:text-base">{description}</p>
      </div>
      <div className="">{children}</div>
    </div>
  )
}
export default Heading
