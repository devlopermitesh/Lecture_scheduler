export default function Banner({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-full min-h-[700px] md:min-h-[900px] overflow-hidden rounded-xl">
      <img
        src="/assets/worklaptop.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover blur-[2px]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10 " />
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center translate-1.5 p-10">
        {children}
      </div>
    </div>
  )
}
