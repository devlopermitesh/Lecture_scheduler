import Logo from './Logo'
const Header = () => {
  return (
    <nav className="flex flex-row w-full h-16 items-center justify-center   px-8  bg-white">
      {/* LogoText */}
      <div className="flex-1 flex   gap-2 items-center ">
        <Logo src={'/favicon.png'} height={40} width={40} className="size-9  inline" />
        <span className="text-center text-2xl font-bold  text-brand-primary my-auto">
          Lecture Scheduler
        </span>
      </div>
    </nav>
  )
}
export default Header
