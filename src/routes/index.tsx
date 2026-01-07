import { createFileRoute } from '@tanstack/react-router'
import { HeroBanner } from '@/components/app/HeroBanner'
import { MainHeader } from '@/components/app/MainHeader'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <>
      <MainHeader />
      <main>
        <HeroBanner />
      </main>
      <footer>Footer</footer>
    </>
  )
}
