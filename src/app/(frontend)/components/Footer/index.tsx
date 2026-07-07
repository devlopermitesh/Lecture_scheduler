import Logo from '../Header/Logo'

const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo / Brand */}
        <div className="flex items-center gap-2">
          <Logo src="/favicon.png" alt="Logo" className="size-10" height={40} width={40} />
          <span className="text-sm font-medium text-brand-primary tracking-tight">
            Lecture Scheduler
          </span>
        </div>

        {/* Credit */}
        <div className="text-xs text-neutral-950 text-center md:text-right">
          <p>
            © {new Date().getFullYear()} {'Mitesh'}
          </p>
          <p className="mt-1">
            Made with <span className="text-blue-500">♥</span> in India
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
