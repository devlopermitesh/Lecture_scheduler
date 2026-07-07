import Footer from './components/Footer'
import LoginForm from './components/Form/LoginForm'
import Header from './components/Header'
import Hero from './components/Hero/Hero'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />

      <main className="flex-1 flex flex-col md:flex-row  py-4  ">
        <Hero />
        <LoginForm />
      </main>

      <Footer />
    </div>
  )
}
