import ImagekitProvider from '@/components/Provider/ImagekitProvider'
import { Toaster } from 'sonner'

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode
}>) => {
  return (
    <ImagekitProvider>
      {children}
      <Toaster />
    </ImagekitProvider>
  )
}
export default Layout
