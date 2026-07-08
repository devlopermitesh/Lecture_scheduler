interface Props {
  title: string
  description: string
  children: React.ReactNode
}
const Heading = ({ children, title, description }: Props) => {
  return (
    <div className="flex flex-row gap-4  sm:items-center justify-between max-w-7xl">
      <div className="">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        <p className="text-sm text-muted-foreground sm:text-base">{description}</p>
      </div>
      <div className="">{children}</div>
    </div>
  )
}
export default Heading
